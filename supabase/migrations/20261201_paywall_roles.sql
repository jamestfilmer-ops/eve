-- ============================================================================
-- EVE — Paywall, roles, and billing-field protection
-- Run in Supabase Dashboard > SQL Editor. Safe to run more than once.
--
-- What this does
--   1. Adds profiles.role, profiles.paywall_enforced and the Stripe status columns
--      the webhook already writes to.
--   2. Creates a profile row automatically for every new sign-up (and backfills
--      any account that never reached /welcome), so Stripe can always attach a plan.
--   3. Stops users from editing their own plan / role / Stripe fields from the
--      browser. Before this, the "profiles_own" policy let any signed-in user run
--      supabase.from('profiles').update({ plan: 'pro' }) and give themselves Pro.
--   4. Enforces free-plan limits in the database (1 project, 8 scenes, 4 characters, 5 ideas,
--      Save the Cat + Hero's Journey only) — but ONLY for accounts where
--      paywall_enforced = true. Every existing account defaults to false, so nothing
--      changes for real users until launch (see PAYWALL.md > Launch day).
-- ============================================================================

-- ── 1. Columns ───────────────────────────────────────────────────────────────
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS role                       text,
  ADD COLUMN IF NOT EXISTS paywall_enforced           boolean     NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS stripe_subscription_status text,
  ADD COLUMN IF NOT EXISTS plan_expires_at            timestamptz;

-- ── 2. Profile row for every user ────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data ->> 'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

INSERT INTO public.profiles (id, full_name)
SELECT u.id, u.raw_user_meta_data ->> 'full_name'
FROM auth.users u
LEFT JOIN public.profiles p ON p.id = u.id
WHERE p.id IS NULL;

-- ── 3. Billing fields are server-only ────────────────────────────────────────
-- Requests made with a user's JWT (role 'authenticated' or 'anon') cannot change
-- these columns; the change is silently reverted so normal profile saves still work.
-- The Stripe webhook (service role) and the SQL editor are unaffected.
CREATE OR REPLACE FUNCTION public.protect_profile_billing_fields()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF coalesce(auth.role(), '') IN ('authenticated', 'anon') THEN
    IF TG_OP = 'INSERT' THEN
      NEW.plan                       := 'free';
      NEW.role                       := NULL;
      NEW.paywall_enforced           := false;
      NEW.stripe_customer_id         := NULL;
      NEW.stripe_subscription_id     := NULL;
      NEW.stripe_subscription_status := NULL;
      NEW.plan_expires_at            := NULL;
    ELSE
      NEW.plan                       := OLD.plan;
      NEW.role                       := OLD.role;
      NEW.paywall_enforced           := OLD.paywall_enforced;
      NEW.stripe_customer_id         := OLD.stripe_customer_id;
      NEW.stripe_subscription_id     := OLD.stripe_subscription_id;
      NEW.stripe_subscription_status := OLD.stripe_subscription_status;
      NEW.plan_expires_at            := OLD.plan_expires_at;
    END IF;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS protect_profile_billing_fields ON public.profiles;
CREATE TRIGGER protect_profile_billing_fields
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_billing_fields();

-- ── 4. Free-plan limits (only for paywall_enforced accounts) ─────────────────
-- Keep in sync with FREE_LIMITS / FREE_FRAMEWORKS in lib/planUtils.js
CREATE OR REPLACE FUNCTION public.is_free_limited(uid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce((
    SELECT p.paywall_enforced
           AND coalesce(p.role, '') <> 'admin'
           AND coalesce(p.plan, 'free') = 'free'
    FROM public.profiles p WHERE p.id = uid
  ), false)
$$;

CREATE OR REPLACE FUNCTION public.enforce_free_limits()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  uid uuid;
  n   int;
BEGIN
  IF TG_TABLE_NAME = 'projects' THEN
    uid := NEW.user_id;
    IF NOT public.is_free_limited(uid) THEN RETURN NEW; END IF;
    IF TG_OP = 'INSERT' THEN
      SELECT count(*) INTO n FROM public.projects WHERE user_id = uid;
      IF n >= 1 THEN RAISE EXCEPTION 'FREE_LIMIT:projects'; END IF;
    END IF;
    IF NEW.framework IS NOT NULL AND NEW.framework NOT IN ('save-the-cat', 'heros-journey') THEN
      RAISE EXCEPTION 'FREE_LIMIT:framework';
    END IF;
    RETURN NEW;
  END IF;

  IF TG_TABLE_NAME = 'ideas' THEN
    IF public.is_free_limited(NEW.user_id) THEN
      SELECT count(*) INTO n FROM public.ideas WHERE user_id = NEW.user_id;
      IF n >= 5 THEN RAISE EXCEPTION 'FREE_LIMIT:ideas'; END IF;
    END IF;
    RETURN NEW;
  END IF;

  SELECT user_id INTO uid FROM public.projects WHERE id = NEW.project_id;
  IF NOT public.is_free_limited(uid) THEN RETURN NEW; END IF;

  IF TG_TABLE_NAME = 'scenes' THEN
    SELECT count(*) INTO n FROM public.scenes WHERE project_id = NEW.project_id;
    IF n >= 8 THEN RAISE EXCEPTION 'FREE_LIMIT:scenes'; END IF;
  ELSIF TG_TABLE_NAME = 'characters' THEN
    SELECT count(*) INTO n FROM public.characters WHERE project_id = NEW.project_id;
    IF n >= 4 THEN RAISE EXCEPTION 'FREE_LIMIT:characters'; END IF;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS enforce_free_limits ON public.projects;
CREATE TRIGGER enforce_free_limits
  BEFORE INSERT OR UPDATE OF framework ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.enforce_free_limits();

DROP TRIGGER IF EXISTS enforce_free_limits ON public.scenes;
CREATE TRIGGER enforce_free_limits
  BEFORE INSERT ON public.scenes
  FOR EACH ROW EXECUTE FUNCTION public.enforce_free_limits();

DROP TRIGGER IF EXISTS enforce_free_limits ON public.ideas;
CREATE TRIGGER enforce_free_limits
  BEFORE INSERT ON public.ideas
  FOR EACH ROW EXECUTE FUNCTION public.enforce_free_limits();

DROP TRIGGER IF EXISTS enforce_free_limits ON public.characters;
CREATE TRIGGER enforce_free_limits
  BEFORE INSERT ON public.characters
  FOR EACH ROW EXECUTE FUNCTION public.enforce_free_limits();

-- ============================================================================
-- TEST ACCOUNTS (run AFTER you have signed up both accounts on the preview site)
-- Replace the two emails, then run just this block.
-- ============================================================================
-- UPDATE public.profiles SET role = 'admin', plan = 'pro', paywall_enforced = true
--  WHERE id = (SELECT id FROM auth.users WHERE email = 'YOUR+eve-admin@gmail.com');
--
-- UPDATE public.profiles SET role = NULL, plan = 'free', paywall_enforced = true
--  WHERE id = (SELECT id FROM auth.users WHERE email = 'YOUR+eve-free@gmail.com');
--
-- Check:
-- SELECT u.email, p.role, p.plan, p.paywall_enforced
--   FROM public.profiles p JOIN auth.users u ON u.id = p.id
--  WHERE u.email LIKE '%+eve-%';
