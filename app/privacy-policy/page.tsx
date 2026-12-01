import { CustomLink, CustomText } from '@/components/site-customization'
import Link from 'next/link'

export const metadata = { title: 'Privacy Policy | Mashkeeza e Roohaniat' }

export default function PrivacyPage() {
  return (
    <main dir="ltr" lang="en" className="mx-auto max-w-3xl px-6 py-12 font-sans text-amber-100">
      <Link href="/" className="underline underline-offset-4"><CustomText name="privacy-policy-70f8bb9a8a">Home</CustomText></Link>
      <article className="mt-6 space-y-5 leading-relaxed">
        <h1 className="gold-text text-3xl font-bold"><CustomText name="privacy-policy-9db108ba6b">Privacy Policy</CustomText></h1>
        <p><CustomText name="privacy-policy-6c070349d8">Last updated 18 November 2026</CustomText></p>
        <p><CustomText name="privacy-policy-3e6b62cd1f">Mashkeeza e Roohaniat is operated by Syed Hassan Shah. We are responsible for how this website handles personal information. You can read our articles without creating an account or providing your name, email address, or phone number. For privacy questions or requests, you can reach us at </CustomText><CustomLink name="privacy-policy-link-113" href="mailto:mashkeezaeroohaniat@gmail.com"><CustomText name="privacy-policy-0f9ad00367">mashkeezaeroohaniat@gmail.com</CustomText></CustomLink><CustomText name="privacy-policy-3a52ce7809">.</CustomText></p>
        <h2 className="gold-text text-xl"><CustomText name="privacy-policy-84d5ce974c">Using the Ism-e-Azam calculator</CustomText></h2>
        <p><CustomText name="privacy-policy-bfbd6c3c5e">The Ism-e-Azam calculator opens in a separate web app. It uses the name or other text you enter to calculate and display your result. The calculator does not save your entries or results, and we do not keep a history of your calculations.</CustomText></p>
        <h2 className="gold-text text-xl"><CustomText name="privacy-policy-326bb4acce">Contacting us</CustomText></h2>
        <p><CustomText name="privacy-policy-fcafa643e1">Contacting us is optional. If you use the website’s contact form, it opens a draft in your email app containing the email address, subject, and message you entered. The website does not store a copy of the form. We receive your message only when you send it from your email app. If you contact us through WhatsApp, we receive your message and can see the phone number associated with it.</CustomText></p>
        <p><CustomText name="privacy-policy-ab74d9df19">We treat your correspondence as private. We use the details you send to understand your enquiry, reply, and follow up on the same matter. Our legal basis for answering general enquiries is our legitimate interest in responding to people who contact us. If you request a quotation or ask us to arrange a paid service, we use the relevant details to take the steps you request before entering into an agreement.</CustomText></p>
        <p><CustomText name="privacy-policy-5d0ac6f94d">Messages you send may remain in our email or messaging account while we handle your enquiry, complete any related follow-up, or resolve a dispute. Where the law requires us to retain a particular record, we keep it for the applicable period.</CustomText></p>
        <h2 className="gold-text text-xl"><CustomText name="privacy-policy-1ba5725f5c">Website hosting</CustomText></h2>
        <p><CustomText name="privacy-policy-71774c0cc9">Cloudflare hosts our website. When you open a page, your browser sends Cloudflare technical information needed to deliver it. This can include your IP address, the page requested, and browser information. We rely on our legitimate interest in keeping the website available, diagnosing faults, and protecting it against misuse.</CustomText></p>
        <h2 id="cookie-information" className="gold-text scroll-mt-6 text-xl"><CustomText name="privacy-policy-f41761c6f3">Cookie information</CustomText></h2>
        <p><CustomText name="privacy-policy-6c8d0c31fd">The animated scroll remembers the feather’s last flight path and which paths remain in the current sequence. It keeps these choices in temporary browser storage for this tab so the animation can vary as you read. These entries contain only path numbers and are normally cleared when you close the tab.</CustomText></p>
        <p><CustomText name="privacy-policy-f54603ffad">Cloudflare Web Analytics is disabled for this website, and the site does not load Vercel Web Analytics.</CustomText></p>
        <h2 className="gold-text text-xl"><CustomText name="privacy-policy-f92e601eb8">External links</CustomText></h2>
        <p><CustomText name="privacy-policy-4112b86e93">If you choose to open Gmail, WhatsApp, or Facebook from our website, your browser connects to that service. Its own privacy policy explains how it handles information when you use it.</CustomText></p>
        <h2 className="gold-text text-xl"><CustomText name="privacy-policy-f79e85e189">Your privacy rights</CustomText></h2>
        <p><CustomText name="privacy-policy-8498aa5c45">You can email </CustomText><CustomLink name="privacy-policy-link-114" href="mailto:mashkeezaeroohaniat@gmail.com"><CustomText name="privacy-policy-0f9ad00367">mashkeezaeroohaniat@gmail.com</CustomText></CustomLink><CustomText name="privacy-policy-f8a9f2dfd2"> to ask whether we hold personal information about you, request a copy, correct an error, or ask for deletion. Depending on the circumstances, you may also ask us to restrict how we use your information, object to processing based on our legitimate interests, or receive information you provided in a portable format. If we rely on your consent for a particular use, you may withdraw it at any time.</CustomText></p>
        <p><CustomText name="privacy-policy-1cd8b94dcd">If you believe we have handled your personal data unlawfully, you have the right to lodge a complaint with the relevant data protection authority.</CustomText></p>
      </article>
    </main>
  )
}
