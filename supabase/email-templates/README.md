# Supabase email templates

Paste these into Supabase: Authentication > Emails.

| File | Where | Subject |
|---|---|---|
| confirm-signup.html | Templates > Confirm sign up | Confirm your email for Eve |
| change-email.html | Templates > Change email address | Confirm your new email address |
| reset-password.html | Templates > Reset password | Reset your Eve password |
| password-changed.html | Security notifications > Password changed | Your Eve password was changed |
| email-changed.html | Security notifications > Email address changed | Your Eve email address was changed |
| phone-changed.html | Security notifications > Phone number changed | Your Eve phone number was changed |

Security notifications are off by default. Turn each one on or Supabase never sends it.
Inline styles and tables only, because Gmail and Outlook strip `<style>` blocks and most modern CSS.
