import Link from 'next/link'
import LegalPage from '../components/LegalPage'
import { LEGAL } from '../../lib/legal'

export const metadata = {
  title: 'Privacy Policy',
  description: 'What Eve collects, why, who processes it, and how to export or delete your data.',
  alternates: { canonical: '/privacy' },
}

const L = LEGAL

const sections = [
  { id: 'who', title: 'Who we are', body: <>
    <p>Eve is operated by {L.operator}, {L.operatorType}, {L.location}. We are responsible for the personal information described here. Contact: {L.email}.</p>
  </> },
  { id: 'collect', title: 'What we collect', body: <>
    <ul>
      <li><strong>Account details:</strong> your email address, the name you give us, and your password, which our sign-in provider stores only in hashed form.</li>
      <li><strong>Your Content:</strong> projects, scenes, characters, plot holes, themes, world notes, questionnaire answers, and ideas you create.</li>
      <li><strong>Preferences:</strong> what you are writing and where you are in it, if you answer the welcome questions.</li>
      <li><strong>Billing details (Pro only):</strong> Stripe collects your payment card and billing address. We receive and store your Stripe customer and subscription IDs, your plan, subscription status, and renewal date. We never receive or store your full card number.</li>
      <li><strong>Technical logs:</strong> our hosting and database providers record IP addresses, browser type, and request times in server logs, used for security and troubleshooting.</li>
      <li><strong>On your device:</strong> which lessons you have marked as read and whether you dismissed the cookie notice are stored in your own browser, not on our servers.</li>
      <li><strong>Messages:</strong> anything you send us by email.</li>
    </ul>
    <p>We do not run advertising, ad trackers, or third-party analytics on Eve.</p>
  </> },
  { id: 'use', title: 'How we use it', body: <>
    <ul>
      <li>To run your account and show you your work (necessary to provide the Service).</li>
      <li>To process payments, manage subscriptions, send receipts and renewal notices, and prevent fraud (necessary for the contract; legal obligations).</li>
      <li>To send account emails such as sign-up confirmation and password resets.</li>
      <li>To keep Eve secure, find and fix bugs, and stop abuse (our legitimate interest in a working, safe service).</li>
      <li>To answer you when you contact us.</li>
    </ul>
  </> },
  { id: 'ai', title: 'Your writing and AI', body: <>
    <p>Eve contains no generative AI. We do not use Your Content to train artificial intelligence, and we do not sell, license, or share it with anyone for that purpose. We do not read Your Content except when you ask for help, when needed to keep the Service secure or working, or when the law requires it.</p>
  </> },
  { id: 'share', title: 'Who processes it for us', body: <>
    <p>We use a small number of service providers, each under its own data-protection terms, only to run Eve:</p>
    <ul>
      {L.vendors.map(v => <li key={v.name}><strong>{v.name}</strong>: {v.purpose} (<a href={v.link}>privacy policy</a>)</li>)}
    </ul>
    <p>Stripe also uses payment data under its own privacy policy to process payments, meet financial regulations, and detect fraud.</p>
    <p>We do not sell personal information, and we do not share it for cross-context behavioral advertising. We may disclose information if the law requires it, to protect someone&rsquo;s safety, or as part of a sale or reorganization of Eve, in which case this policy continues to apply to your information.</p>
  </> },
  { id: 'cookies', title: 'Cookies and browser storage', body: <>
    <p>Eve uses only what it needs to work: browser storage that keeps you signed in, your lesson progress, and your cookie-notice choice. Stripe&rsquo;s checkout pages set their own cookies for security and fraud prevention. We use no advertising or analytics cookies, so there is nothing to opt out of.</p>
  </> },
  { id: 'retention', title: 'How long we keep it', body: <>
    <ul>
      <li>Account details and Your Content: while your account exists.</li>
      <li>After you delete your account: removed from our live database immediately; any copies in provider backups expire within {L.deletionDays} days.</li>
      <li>Payment records: Stripe keeps transaction records as financial law requires. We keep subscription IDs only while your account exists.</li>
      <li>Server logs: kept by our hosting and database providers for their standard log periods, then deleted.</li>
    </ul>
  </> },
  { id: 'rights', title: 'Your choices and rights', body: <>
    <ul>
      <li><strong>Export:</strong> Profile &rarr; Export my data downloads everything you have written as a file.</li>
      <li><strong>Correct:</strong> edit your name and details on your Profile.</li>
      <li><strong>Delete:</strong> Profile &rarr; Delete account removes your account and content and cancels any subscription.</li>
      <li><strong>Billing:</strong> Profile &rarr; Manage billing opens Stripe&rsquo;s portal to update your card, see invoices, or cancel.</li>
    </ul>
    <p>Depending on where you live (for example California, other US states, the UK, or the EU), you may also have the right to know what we hold about you, to object to or restrict certain uses, and to appeal a decision about your request. Email {L.email}; we will answer within 30 days. We will not treat you differently for using these rights. If you are in the UK or EU, you can also complain to your data protection authority.</p>
  </> },
  { id: 'security', title: 'Security', body: <>
    <p>Data is encrypted in transit (HTTPS) and at rest by our database provider. Row-level security means each account can only reach its own records. Billing fields can only be changed by our payment system, not from a browser. No system is perfectly secure; if a breach affects your information, we will tell you as the law requires.</p>
  </> },
  { id: 'children', title: 'Children', body: <>
    <p>Eve is not directed to children under {L.minAge}, and we do not knowingly collect their information. If you believe a child under {L.minAge} has an account, email {L.email} and we will delete it.</p>
  </> },
  { id: 'transfers', title: 'Where data is processed', body: <>
    <p>Eve is run from the United States. Our providers may process data in the United States and other countries. Where the law requires, they rely on approved safeguards such as standard contractual clauses.</p>
  </> },
  { id: 'changes', title: 'Changes to this policy', body: <>
    <p>We will post changes here and update the date above. For material changes we will notify you by email or in the app at least 14 days before they take effect. We review this policy at least once a year.</p>
  </> },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={<>The short version: your writing belongs to you. We keep only what we need to run Eve, we never sell your data or use your writing to train AI, and you can export or delete everything yourself from your <Link href="/profile">Profile</Link>.</>}
      sections={sections}
      related={[{ href: '/terms', label: 'Terms of Service' }, { href: '/refunds', label: 'Refunds & Billing' }]}
    />
  )
}
