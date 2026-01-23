import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Privacy Policy | OffCourtz",
  description: "Privacy Policy for OffCourtz - AI Tennis Coach App",
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </Button>

        <article className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-sm text-muted-foreground mb-2">Date: January 1, 2026</p>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-8">Privacy Policy</h1>
          
          <p className="lead">
            Offcourtz B.V. (&apos;Offcourtz&apos;) respects your privacy and is committed to protecting your personal data.
          </p>
          
          <p>
            Please read this privacy policy carefully as it contains important information relating to your personal information and how Offcourtz uses it. It describes who we are, how and why we collect, store, use and share your personal information, your rights in relation to your personal information and on how to contact Offcourtz, as well as supervisory authorities in case you have a complaint.
          </p>

          <h2>Art. 1 Offcourtz</h2>
          <p>
            This app is operated by Offcourtz B.V., a private company with limited liability, having its corporate seat in Amsterdam, the Netherlands, registered with the Dutch Trade Register under number 98251120. We specialize in providing online tennis training for players. To find out more information about us you can visit our website: www.offcourtz.com.
          </p>
          <p>
            We collect, use and are responsible for certain personal information about you. When we do so we are regulated under the General Data Protection Regulation (GDPR) which applies across the European Union and we are responsible as a &apos;controller&apos; of that personal information for the purposes of those laws.
          </p>

          <h2>Art. 2 Our App</h2>
          <p>
            This privacy policy relates to your use of our app.
          </p>
          <p>
            Throughout our app we may have links to other apps/websites owned and operated by certain trusted third parties, in order to make additional products and services available to you. These other third-party websites may also gather information about you in accordance with their own separate privacy policies. For information on privacy relating to these other third-party websites, please consult their privacy policies accordingly.
          </p>

          <h2>Art. 3 The collection and use of your personal information</h2>
          <p>We collect personal information about you in the following ways:</p>
          <ul>
            <li>when you register an account with us;</li>
            <li>when you sign up to a subscription to our app;</li>
            <li>when you access our app;</li>
            <li>through your use of our app;</li>
            <li>when you contact us or send us feedback;</li>
            <li>when you purchase products or services via our website or app;</li>
            <li>when you post material and information to our website or app;</li>
            <li>when you complete customer surveys via our app.</li>
          </ul>
          <p>
            We collect this personal information from you either directly, such as when you create an account with us, contact us or sign up for a subscription via our app, or indirectly, such as your browsing activity while on our website or app (see &apos;Cookies&apos; below).
          </p>
          <p>
            This website or app is not intended for use by children under the age of 18 and we do not knowingly collect or use personal information relating to children.
          </p>

          <h2>Art. 4 Our legal basis for processing your personal information</h2>
          <p>
            When we use your personal information, we are required to have a legal basis for doing so. There are numerous different legal bases upon which we may rely, depending on what personal information we process and why.
          </p>
          <p>The legal bases we may rely on include:</p>
          <ul>
            <li><strong>Consent:</strong> where you have given us clear consent for us to process your personal information for a specific purpose</li>
            <li><strong>Contract:</strong> where our use of your personal information is necessary for a contract we have with you, or because you have asked us to take specific steps before entering into a contract</li>
            <li><strong>Legal Obligation:</strong> where our use of your personal information is necessary for us to comply with the law (not including contractual obligations)</li>
            <li><strong>Legitimate Interests:</strong> where our use of your personal information is necessary for our legitimate interests or the legitimate interests of a third party (unless there is a good reason to protect your personal information, which overrides our legitimate interests)</li>
          </ul>

          <h2>Art. 5 When and how we use the personal information we collect from you</h2>
          <p>
            <strong>Free content:</strong> we require you to provide us with your name, country, date of birth, email address and payment details to enable us to create your account and allow you to access some of our free content.
          </p>
          <p>
            <strong>Paid content:</strong> we require you to provide your name, country, date of birth, email address and payment details to enable us to provide you with a paid subscription to our services and to allow you to access our paid content.
          </p>
          <p>
            We will inform you at the point of collecting information from you, whether you are required to provide the information to us.
          </p>

          <h2>Art. 6 Who we share your personal information with</h2>
          <p>We may share your personal information with third parties, such as our suppliers. For a list of third parties we share your data with see the list below:</p>
          <ul>
            <li>MongoDB</li>
            <li>Amazon AWS</li>
            <li>Facebook</li>
            <li>Google</li>
            <li>Stripe</li>
          </ul>
          <p>
            We will share your personal information when we believe it is necessary for us to do so in order to comply with a legal obligation under applicable law, or respond to valid legal process, such as a search warrant or a court order. We also will share your personal information where we believe that it is necessary for the purpose of our own, or a third party&apos;s legitimate interest relating to national security, law enforcement, litigation, criminal investigation.
          </p>
          <p>
            Should we sell our company, we will share all of the personal information we hold with the acquirer, in order to facilitate a smooth transaction and not to affect or impact upon the delivery of the service to you. You will be notified of any change in the privacy policy.
          </p>

          <h2>Art. 7 Transfer of your information out of the EEA</h2>
          <p>We may transfer your personal information to the following Companies which are located in countries outside the Netherlands and European Economic Area (EEA):</p>
          <ul>
            <li>MongoDB</li>
            <li>Amazon AWS</li>
            <li>Facebook</li>
            <li>Google</li>
            <li>Stripe</li>
          </ul>
          <p>
            Such countries do not have the same data protection laws as the Netherlands and EEA. Whilst the European Commission has not given a formal decision that such countries provide an adequate level of data protection similar to those which apply in the Netherlands and EEA, any transfer of your personal information will be subject to a suitable safeguards, such as the European Commission approved contract clauses.
          </p>
          <p>
            If you would like further information please contact us (see &apos;How to contact us&apos; below). We will not otherwise transfer your personal information outside of the EEA or to any organization (or subordinate bodies) governed by public international law or which is set up under any agreement between two or more countries.
          </p>

          <h2>Art. 8 Cookies and tracking technologies</h2>
          <p>
            Cookies are small data files stored on a user&apos;s computer or mobile device. Cookies may retain log-in information, save preferences, and even direct users to the spot where they last browsed. Almost every website or app uses cookies to track data and create personal experiences for users. They&apos;re also a key component of analytics functionality.
          </p>
          <p>
            We use cookies and other similar tracking technologies such as web beacons, action tags, single-pixel gifs on our website. These help us recognise you and your device and store some information about your preferences or past actions.
          </p>
          <p>
            For further information on our use of cookies, please see our <Link href="/cookie-policy" className="text-court-green hover:underline">Cookie Policy</Link>.
          </p>

          <h2>Art. 9 Newsletters</h2>
          <p>
            We would like to send you information about our services and products, as well as competitions and any special offers, which may be of interest to you and will improve your experience of our service. Where we have your consent or it is in our legitimate interests to do so, we may do this by email and text messaging.
          </p>
          <p>You are agreeing to receive newsletters when you register an account with us.</p>
          <p>If you have previously agreed to being contacted in this way, you can unsubscribe at any time by:</p>
          <ul>
            <li>contacting us at contact@offcourtz.com</li>
            <li>using the &apos;unsubscribe&apos; link in emails and on our website</li>
          </ul>
          <p>It may take up to 7 days for this to take place.</p>

          <h2>Art. 10 Your rights</h2>
          <p>Under the General Data Protection Regulation (GDPR) you have a number of important rights. In summary, those include rights to:</p>
          <ul>
            <li>access to your personal information and to certain other supplementary information that this Privacy Notice is already designed to address</li>
            <li>require us to correct any mistakes in your information which we hold</li>
            <li>require the erasure of personal information concerning you in certain situations</li>
            <li>receive the personal information concerning you which you have provided to us, in a structured, commonly used and machine-readable format and have the right to transmit those data to a third party in certain situations</li>
            <li>object at any time to processing of personal information concerning you for direct marketing</li>
            <li>object to decisions being taken by automated means which produce legal effects concerning you or similarly significantly affect you</li>
            <li>object in certain other situations to our continued processing of your personal information</li>
            <li>otherwise restrict our processing of your personal information in certain circumstances</li>
          </ul>
          <p>If you would like to exercise any of these rights, please:</p>
          <ul>
            <li>email or write to us at contact@offcourtz.com</li>
            <li>provide us with enough information to identify you (e.g. name, address and date of birth)</li>
            <li>provide us with proof of your identity and address (a copy of your driving license or passport and a recent utility or credit card bill)</li>
            <li>let us know the information to which your request relates to</li>
          </ul>

          <h2>Art. 11 Keeping your personal information secure</h2>
          <p>
            We have security measures in place to prevent your personal information from being accidentally lost or used or accessed in an unauthorized way. We limit access to your personal information to those who have a genuine business need to know it. Those processing your information will do so only in an authorized manner and are subject to a duty of confidentiality.
          </p>
          <p>
            We have additional procedures in place to deal with any suspected data security breach. We will notify you and any applicable regulator of a suspected data security breach where we are legally required to do so.
          </p>
          <p>
            If you want detailed information on how to protect your information and your computers and devices against fraud, identity theft, viruses and many other online problems, please visit https://veiliginternetten.nl
          </p>

          <h2>Art. 12 Ways to complain</h2>
          <p>We hope that we can resolve any query or concern you may have about our use of your information.</p>
          <p>
            The General Data Protection Regulation (GDPR) also gives you the right to lodge a complaint with a supervisory authority, in particular in the European Union (or European Economic Area) state where you work, live or where any alleged infringement of data protection laws occurred. The supervisory authority in the Netherlands is the Information Commissioner (autoriteit persoonsgegevens) who may be contacted at https://www.autoriteitpersoonsgegevens.nl/contact
          </p>

          <h2>Art. 13 Retention period</h2>
          <p>
            When the user subscription ends, the account of the user remains accessible, including the content posted on it. If the user does not conclude a new agreement within one year after the end of the user subscription, all content from the account will be removed, except for the personal data provided by the user. To permanently delete the account and all personal data, the user must send an email with that request to Offcourtz.
          </p>

          <h2>Art. 14 Changes to this privacy policy</h2>
          <p>This privacy policy was published on January 15, 2026.</p>
          <p>We may change this privacy policy from time to time, when we do we will inform you via email.</p>

          <h2>Art. 15 How to contact us</h2>
          <p>
            Please contact us if you have any questions about this privacy notice or the personal information we hold about you. If you wish to have this privacy policy transformed to a different format such as large print, please see our contact details below.
          </p>
          <p>If you wish to contact us please send an email to <a href="mailto:contact@offcourtz.com" className="text-court-green hover:underline">contact@offcourtz.com</a>.</p>
        </article>
      </div>
    </main>
  )
}
