import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Terms & Conditions | OffCourtz",
  description: "Terms & Conditions for OffCourtz - AI Tennis Coach App",
}

export default function TermsConditionsPage() {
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
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-8">General Terms & Conditions</h1>

          <h2>Article 1 Definitions</h2>
          <ul>
            <li><strong>Additions:</strong> the service(s) and/or product(s) that a User can obtain in addition to the provision of the Facilities, whether or not for a fee.</li>
            <li><strong>App:</strong> the Offcourtz mobile application, including all its content, functions and services, available through the Google Play Store and the Apple Store.</li>
            <li><strong>Facilities:</strong> what is made available via the App for the execution of the User Agreement.</li>
            <li><strong>Offcourtz:</strong> Offcourtz B.V., a private company with limited liability, having its corporate seat in Amsterdam, the Netherlands, registered with the Dutch Trade Register under number 98251120.</li>
            <li><strong>Personal Data:</strong> all data relating to the personal details of the User provided to Offcourtz.</li>
            <li><strong>User:</strong> any natural person who has entered into an agreement with Offcourtz for the use of the App, with or without a trial period or whether or not for a fee.</li>
            <li><strong>User Agreement:</strong> the agreement between the User and Offcourtz under which Offcourtz makes the Facilities and possible Additions available to the User.</li>
            <li><strong>Website:</strong> the Offcourtz website www.offcourtz.com.</li>
          </ul>

          <h2>Article 2 Applicability</h2>
          <p>
            2.1 These general terms and conditions apply to the formation and execution of all agreements regarding the use of the Facilities and any Additions concluded between Offcourtz and the user of related services and/or products.
          </p>

          <h2>Article 3 User Agreement</h2>
          <p>3.1 A User Agreement is concluded when:</p>
          <ul>
            <li>i) the User has provided all necessary information and has (electronically) signed for agreement; or</li>
            <li>ii) the User uses the Facilities and/or Additions.</li>
          </ul>
          <p>The User Agreement is strictly personal.</p>
          <p>
            3.2 A User Agreement is entered into for a period of one month or one year and can be terminated in accordance with Article 8.1 of these general terms and conditions. This agreement is automatically extended for an equal period unless automatic renewal by the User is disabled at least 24 hours prior to the end of the User Agreement.
          </p>
          <p>
            3.3 When the User Agreement is concluded through the App, the User has fourteen days from the date of registration to cancel without giving any reason and without additional costs.
          </p>
          <p>
            3.4 The User who cancels in accordance with Article 3.3 is entitled to a refund of payments made, unless the User has used the Facilities and/or Additions.
          </p>
          <p>
            3.5 The User Agreement and the general terms and conditions together constitute the entirety of the rights and obligations of Offcourtz and the User, and replace all previous statements, written or verbal agreements, and/or other similar correspondence.
          </p>
          <p>
            3.6 Rights and obligations arising from the User Agreement and these general terms and conditions cannot be partially or fully transferred.
          </p>
          <p>
            3.7 When the User enters into a new or additional User Agreement, these general terms and conditions apply unless expressly agreed otherwise in writing.
          </p>

          <h2>Article 4 Use</h2>
          <p>
            4.1 The use begins on the first day of the initial term and continues until the User Agreement ends in the agreed manner.
          </p>
          <p>
            4.2 The User Agreement specifies the type of use for which the agreement is entered into.
          </p>

          <h2>Article 5 Payments</h2>
          <p>
            5.1 Payments to Offcourtz are made in accordance with the User Agreement. If the User Agreement does not adequately provide for the method of payment, the costs must be paid to Offcourtz before the User uses the Facilities and/or Additions subject to the User Agreement. If the User Agreement pertains to Facilities and/or Additions for which periodic payments are required, payment is made through automatic debit. Payment is made at the end of each period for which the User Agreement has been concluded, except for one-time purchases in the webstore.
          </p>
          <p>
            5.2 Payments made by a User in accordance with a User Agreement will not be refunded.
          </p>
          <p>
            5.3 If payment is not timely made, access to the App may be (temporarily) blocked. Instructions will be sent by email on how to make the payment and regain access to the App.
          </p>
          <p>
            5.4 Payments made by the User will not be refunded if the Facilities and/or Additions cannot be fully utilized due to force majeure.
          </p>

          <h2>Article 6 Intellectual Property Rights</h2>
          <p>
            6.1 All content (text, visuals) in the App or on the Website is protected by copyright. Offcourtz remains the owner of all (intellectual property) rights provided by the Facilities and/or Additions at all times.
          </p>
          <p>
            6.2 All rights related to Offcourtz, trainings, videos, and other content are reserved by Offcourtz and its affiliated companies. None of this may be reproduced, stored in an automated database, or made public in any form or manner without the prior written consent of Offcourtz.
          </p>
          <p>
            6.3 The User is not allowed to use logos or any references to Offcourtz for business purposes without prior written consent of Offcourtz.
          </p>
          <p>
            6.4 The User is liable for any and all loss or damages to Offcourtz resulting from the violation of Articles 6.2 or 6.3 of these general terms and conditions.
          </p>
          <p>
            6.5 Offcourtz does not become the owner of the content posted by the User on the User&apos;s profile. However, if this content is provided with instructions of Offcourtz and is reposted by Offcourtz on the User&apos;s profile, the other provisions of this article apply accordingly.
          </p>

          <h2>Article 7 Risk and Limitations of Liability</h2>
          <p>
            7.1 The use of the Facilities and/or Additions is at the User&apos;s own risk.
          </p>
          <p>
            7.2 Offcourtz accepts no liability for any direct or indirect damages, losses or injuries resulting from the use of or inability to use the App or its information, except and to the extent where Dutch law prohibits such exclusion (e.g. for intent or gross negligence). Offcourtz is not responsible for errors, omissions or typos in the App&apos;s or the Website&apos;s content. Offcourtz does not accept any liability for the unavailability of the App due to planned regular maintenance or force majeure.
          </p>
          <p>
            7.3 Neither Offcourtz nor its employees accept liability for material or immaterial damage or injury caused by a User to any third party.
          </p>
          <p>
            7.4 The limitations of liability in this article apply to employees and all other entities that support Offcourtz in the execution of the User Agreement.
          </p>

          <h2>Article 8 Termination of User Agreement</h2>
          <p>
            8.1 A User Agreement can be terminated by disabling the automatic renewal at least twenty-four hours before the new payment period.
          </p>
          <p>
            8.2 When a User Agreement has been concluded and the User does not terminate the User Agreement in a timely manner, the User Agreement will continue for the agreed period for the same duration, unless automatic renewal is disabled at least twenty-four hours before the new payment period. The User can terminate the User Agreement in accordance with Article 8.1.
          </p>
          <p>8.3 Offcourtz has the right to terminate the User Agreement, with or without immediate effect, when:</p>
          <ul>
            <li>The User violates these general terms and conditions; or</li>
            <li>A third party uses the Facilities and/or Additions by impersonating the User, for example, by using login information, and the User is aware of this or should be aware of it.</li>
          </ul>
          <p>
            8.4 When a User Agreement is terminated based on a reason mentioned in Article 8.3, Offcourtz retains the right to use (a portion of) the payments already made for costs incurred by Offcourtz. Offcourtz will not process user requests from the former User.
          </p>
          <p>
            8.5 When a fixed-term User Agreement is terminated before the end of the agreed period based on a reason mentioned in Article 8.3, the former User remains liable for the subscription fee until the user period expires.
          </p>
          <p>
            8.6 If Offcourtz terminates its business, interim termination by Offcourtz is possible with due regard to a notice period of one calendar month. In that case, the payment obligation for the remaining duration of the User Agreement will lapse.
          </p>

          <h2>Article 9 Changes</h2>
          <p>
            9.1 Offcourtz can change the agreed rates in the User Agreement or the offered Facilities and/or Additions. Adjustments to rates due to government measures can be implemented immediately, regardless of the amount.
          </p>
          <p>
            9.2 When Offcourtz intends to change its rates for the offered Facilities and/or Additions, it informs the User within a reasonable period before the new rates take effect. Offcourtz informs the User through a (digital) letter or via the website. The User is given the opportunity to terminate the User Agreement with due regard to a reasonable notice period of no less than one calendar month.
          </p>
          <p>
            9.3 Offcourtz can change these general terms and conditions at any time, provided that the change does not disproportionately harm the User in the exercise of its rights. Amended general terms and conditions come into effect on the day they are posted on the Website.
          </p>

          <h2>Article 10 Personal Data and Privacy Policy</h2>
          <p>
            10.1 The User provides Personal Data to Offcourtz.
          </p>
          <p>
            10.2 Offcourtz processes the Personal Data provided by the User and keeps it during the use of the App.
          </p>
          <p>
            10.3 By agreeing to these general terms and conditions, the User gives consent to Offcourtz to process the provided Personal Data. Offcourtz processes Personal Data in accordance with the General Data Protection Regulation (GDPR). The User&apos;s use of the App is subject to Offcourtz&apos; <Link href="/privacy-policy" className="text-court-green hover:underline">Privacy Policy</Link>.
          </p>
          <p>
            10.4 When the User Agreement ends, the account of the User remains accessible, including the content posted on it. If the User does not conclude a new agreement within one year after the end of the User Agreement, all content from the account will be removed, except for the Personal Data provided by the User. To permanently delete the account and all Personal Data, the User must send an email with that request to Offcourtz.
          </p>
          <p>
            10.5 By agreeing to these general terms and conditions, the User gives consent to Offcourtz to send offers and special promotions to the User via email or other means, unless the User indicates that they do not wish to receive them.
          </p>
          <p>
            10.6 For the processing of Personal Data, Offcourtz may engage service providers (processors) who process Personal Data on behalf of Offcourtz. A data processing agreement is concluded with the service provider that meets the requirements of the General Data Protection Regulation (GDPR). This could include IT service providers who support keeping Offcourtz&apos;s systems safe and stable. Data is processed in accordance with the general terms and conditions of that third party. Offcourtz does not accept liability for this.
          </p>

          <h2>Article 11 Dispute Resolution</h2>
          <p>
            11.1 If any of the provisions of these general terms and conditions are annulled, the remaining part will be maintained as fully as possible.
          </p>
          <p>
            11.2 The legal relationship between the User and Offcourtz is exclusively governed by Dutch law.
          </p>
          <p>
            11.3 All disputes arising from that legal relationship between the User and Offcourtz will be settled exclusively by the competent court in Amsterdam, the Netherlands.
          </p>

          <h2>Article 12 Incorporation Clause</h2>
          <p>
            12.1 The general terms and conditions of Offcourtz B.V. (General Terms and Conditions Offcourtz) are made available at www.offcourtz.com.
          </p>
          <p>
            12.2 The <Link href="/privacy-policy" className="text-court-green hover:underline">Privacy Policy</Link> of Offcourtz is an integral part of these general terms and conditions.
          </p>
        </article>
      </div>
    </main>
  )
}
