import Link from 'next/link'
import LegalPage from '../components/LegalPage'
import { LEGAL } from '../../lib/legal'

export const metadata = {
  title: 'Terms of Service',
  description: 'The terms for using Eve, the no-AI story workspace and craft library for writers.',
  alternates: { canonical: '/terms' },
}

const L = LEGAL

const sections = [
  { id: 'agreement', title: 'Agreement', body: <>
    <p>These Terms of Service (&ldquo;Terms&rdquo;) are an agreement between you and {L.operator}, {L.operatorType}, based in {L.location} (&ldquo;Eve,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;). By creating an account or using {L.site} (the &ldquo;Service&rdquo;), you agree to these Terms and to our <Link href="/privacy">Privacy Policy</Link>. If you do not agree, do not use the Service.</p>
  </> },
  { id: 'eligibility', title: 'Who can use Eve', body: <>
    <p>You must be at least {L.minAge} years old. If you are under 18, you may use Eve only with the permission of a parent or guardian, and only a parent or guardian may purchase a subscription for you. You must give accurate account information and keep it current.</p>
  </> },
  { id: 'what-eve-is', title: 'What Eve is, and is not', body: <>
    <p>Eve is a craft library and a story-development workspace. It contains no generative artificial intelligence: it does not write, rewrite, suggest, or autocomplete text for you.</p>
    <p>Lessons, frameworks, glossaries, and script references are educational. They are not professional, legal, or career advice, and we make no promise that any project will be produced, published, sold, or succeed. Framework names and book titles (for example &ldquo;Save the Cat&rdquo;) belong to their owners; we describe publicly known methods and are not affiliated with or endorsed by those owners. Links to outside scripts and books go to third-party sites we do not control.</p>
  </> },
  { id: 'your-account', title: 'Your account', body: <>
    <p>Keep your password private. You are responsible for activity under your account. Tell us promptly at {L.email} if you believe your account has been accessed without permission.</p>
  </> },
  { id: 'your-content', title: 'Your content', body: <>
    <p>You own what you write in Eve: projects, scenes, characters, notes, ideas, and answers (&ldquo;Your Content&rdquo;). You give us a limited, non-exclusive, royalty-free license to host, store, back up, display, and transmit Your Content only as needed to run the Service for you. This license ends when you delete the content or your account, except for copies held for a limited time in backups.</p>
    <p>We do not use Your Content to train artificial intelligence, and we do not sell or license it to anyone who does. We do not read Your Content except when you ask for help, when needed to keep the Service secure or working, or when the law requires it.</p>
    <p>You are responsible for Your Content and confirm you have the right to store it. Keep your own copies; you can download all of it at any time from your Profile (&ldquo;Export my data&rdquo;).</p>
  </> },
  { id: 'acceptable-use', title: 'Acceptable use', body: <>
    <p>Do not: break the law using Eve; upload malware; probe, scan, overload, or attack the Service; access another person&rsquo;s account; scrape, copy, resell, or republish the lesson library or other Eve content except for brief quotation with attribution; reverse engineer the Service except where the law allows it; or use Eve to infringe anyone&rsquo;s rights.</p>
  </> },
  { id: 'plans', title: 'Free and Pro plans', body: <>
    <p>Eve has a free plan and a paid plan called Pro. What each includes is listed on the <Link href="/pricing">pricing page</Link>. We may change features or limits; if a change reduces what a paid plan includes, we will tell you in advance and you can cancel.</p>
  </> },
  { id: 'subscriptions', title: 'Subscriptions, renewal, and cancellation', body: <>
    <p><strong>Pro renews automatically.</strong> Pro costs {L.prices.monthly} or {L.prices.annual}, plus any tax that applies, charged in advance to the payment method you provide. Your subscription renews automatically at the end of each billing period, at the then-current price, until you cancel.</p>
    <p><strong>Cancel anytime.</strong> Go to Profile &rarr; Manage billing, or email {L.email}. Cancellation takes effect at the end of the current billing period, and you keep Pro until then. We do not charge cancellation fees.</p>
    <p><strong>Notices.</strong> You will receive an email receipt for each payment. For annual plans we will email you before each renewal. We will give you at least {L.priceChangeNoticeDays} days&rsquo; notice before a price increase applies to you, and you can cancel before it takes effect.</p>
    <p><strong>Failed payments.</strong> If a payment fails, our payment processor may retry the charge. If it cannot be collected, your account moves to the free plan; Your Content is kept.</p>
    <p>Payments are processed by Stripe, Inc. We never see or store your full card number. Stripe&rsquo;s own terms and <a href="https://stripe.com/privacy">privacy policy</a> also apply to the payment.</p>
  </> },
  { id: 'refunds', title: 'Refunds', body: <>
    <p>Our <Link href="/refunds">Refund Policy</Link> is part of these Terms. In short: you may request a full refund within {L.refundWindowDays} days of your first Pro payment, and within {L.refundWindowDays} days of an annual renewal charge. Rights you have under consumer-protection law are not affected.</p>
  </> },
  { id: 'free-plan-downgrade', title: 'What happens when Pro ends', body: <>
    <p>If Pro ends, your account returns to the free plan. Nothing you wrote is deleted. Projects, scenes, and characters beyond the free limits stay readable and exportable, but you cannot add more until you are within the limits or upgrade again.</p>
  </> },
  { id: 'termination', title: 'Ending your account', body: <>
    <p>You can delete your account at any time from your Profile. Deleting your account cancels any active subscription and permanently removes Your Content as described in the <Link href="/privacy">Privacy Policy</Link>.</p>
    <p>We may suspend or close an account that breaks these Terms, puts the Service or other users at risk, or that we are legally required to close. Except in cases of serious abuse or legal requirement, we will tell you first and give you a chance to export Your Content. If we close a paid account without cause, we will refund the unused part of the current period.</p>
    <p>If we ever shut the Service down, we will give at least 30 days&rsquo; notice, time to export, and a prorated refund of prepaid fees.</p>
  </> },
  { id: 'availability', title: 'Availability', body: <>
    <p>We work to keep Eve available and your data safe, but the Service may be interrupted for maintenance or by events outside our control. We may change or remove features; if a change materially reduces a paid feature, the subscription section above applies.</p>
  </> },
  { id: 'disclaimers', title: 'Disclaimers', body: <>
    <p>To the fullest extent the law allows, the Service is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement. Some places do not allow these exclusions, so some may not apply to you.</p>
  </> },
  { id: 'liability', title: 'Limitation of liability', body: <>
    <p>To the fullest extent the law allows, we are not liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, revenue, or data. Our total liability for any claim relating to the Service is limited to the greater of the amount you paid us in the 12 months before the claim or US $50. Nothing in these Terms limits liability that cannot be limited by law, such as for fraud or gross negligence.</p>
  </> },
  { id: 'indemnity', title: 'Indemnity', body: <>
    <p>If you use Eve to break the law or infringe someone else&rsquo;s rights, and that leads to a claim against us, you agree to cover our reasonable costs of that claim, to the extent the law allows.</p>
  </> },
  { id: 'law', title: 'Governing law and disputes', body: <>
    <p>These Terms are governed by the laws of the State of {L.governingLaw} and applicable US federal law, without regard to conflict-of-law rules. Please contact us first; most problems can be solved by email. Any dispute that cannot be resolved informally will be brought in the state or federal courts located in {L.venue}, and both parties consent to that venue, except that either party may bring an individual claim in small-claims court where it qualifies. If you live outside the United States, mandatory consumer-protection laws of your country still apply.</p>
  </> },
  { id: 'copyright', title: 'Copyright complaints', body: <>
    <p>If you believe something on Eve infringes your copyright, email {L.email} with the work, where it appears, your contact details, and a statement that you are the owner or authorized to act for the owner.</p>
  </> },
  { id: 'changes', title: 'Changes to these Terms', body: <>
    <p>We will post updated Terms on this page and change the date above. For material changes we will notify you by email or in the app at least 14 days before they take effect. Continuing to use Eve after that date means you accept the updated Terms; if you do not, you can cancel and delete your account.</p>
  </> },
  { id: 'misc', title: 'Everything else', body: <>
    <p>These Terms, the Privacy Policy, and the Refund Policy are the whole agreement between you and us about the Service. If a part is found unenforceable, the rest stays in effect. If we do not enforce a term right away, we have not waived it. You may not transfer your account; we may transfer these Terms if Eve is sold or reorganized, and we will tell you if that happens.</p>
    <p>Contact: {L.operator}, {L.location}, {L.email}.</p>
  </> },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={<>The short version: you own what you write, Eve never uses AI on it or trains AI with it, Pro renews automatically until you cancel, and you can cancel or delete your account yourself at any time.</>}
      sections={sections}
      related={[{ href: '/privacy', label: 'Privacy Policy' }, { href: '/refunds', label: 'Refunds & Billing' }]}
    />
  )
}
