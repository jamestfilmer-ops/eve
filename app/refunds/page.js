import Link from 'next/link'
import LegalPage from '../components/LegalPage'
import { LEGAL } from '../../lib/legal'

export const metadata = {
  title: 'Refunds & Billing',
  description: 'How Eve Pro billing, renewal, cancellation, and refunds work.',
  alternates: { canonical: '/refunds' },
}

const L = LEGAL

const sections = [
  { id: 'price', title: 'What Pro costs', body: <>
    <p>Eve Pro is {L.prices.monthly} or {L.prices.annual}, plus any tax that applies where you live. The price you agree to at checkout is what you pay until you cancel or we give you at least {L.priceChangeNoticeDays} days&rsquo; notice of a change.</p>
  </> },
  { id: 'renewal', title: 'Automatic renewal', body: <>
    <p>Pro renews automatically at the end of each month or year and charges the payment method on file, until you cancel. You get an email receipt for every charge, and annual subscribers get a reminder email before each renewal.</p>
  </> },
  { id: 'cancel', title: 'How to cancel', body: <>
    <p>Profile &rarr; Manage billing &rarr; Cancel plan. It takes a few clicks and needs no email or call. You can also email {L.email}. Cancellation stops the next renewal; you keep Pro until the end of the period you already paid for, and nothing you wrote is deleted.</p>
  </> },
  { id: 'refunds', title: 'Refunds', body: <>
    <ul>
      <li><strong>First payment:</strong> full refund if you ask within {L.refundWindowDays} days of your first Pro charge, no questions asked.</li>
      <li><strong>Annual renewals:</strong> full refund if you ask within {L.refundWindowDays} days of the renewal charge.</li>
      <li><strong>Monthly renewals:</strong> not refunded for partial months, but you keep access until the end of the month.</li>
      <li><strong>Our mistakes:</strong> if you were charged twice, charged after cancelling, or charged when Eve was unavailable for an extended time, we refund the affected amount.</li>
    </ul>
    <p>To request a refund, email {L.email} from your account email address. Refunds go back to the original payment method; your bank usually shows them within 5 to 10 business days. When a refund is issued, Pro ends and your account returns to the free plan.</p>
    <p>If the law where you live gives you more rights than this policy, those rights apply.</p>
  </> },
  { id: 'failed', title: 'Failed payments', body: <>
    <p>If a renewal payment fails, Stripe may retry it over the following days and email you to update your card. If it still cannot be collected, your account returns to the free plan. Your writing is kept.</p>
  </> },
  { id: 'disputes', title: 'Billing questions', body: <>
    <p>Please email {L.email} before disputing a charge with your bank. We can usually fix billing problems faster, and a chargeback can lock your account while it is reviewed.</p>
  </> },
]

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds & Billing"
      intro={<>Pro renews automatically until you cancel. Cancel from Profile &rarr; Manage billing in a few clicks. First payments and annual renewals are refundable for {L.refundWindowDays} days. See the <Link href="/terms">Terms of Service</Link> for the full agreement.</>}
      sections={sections}
      related={[{ href: '/terms', label: 'Terms of Service' }, { href: '/privacy', label: 'Privacy Policy' }, { href: '/pricing', label: 'Pricing' }]}
    />
  )
}
