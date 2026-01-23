import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Cookie Policy | OffCourtz",
  description: "Cookie Policy for OffCourtz - AI Tennis Coach App",
}

export default function CookiePolicyPage() {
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
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-charcoal mb-8">Cookie Policy</h1>
          
          <p>
            Cookies are small (text) files that a web page server places on the computer, tablet, or other electronic device (hereinafter: &quot;computer&quot;) when visiting a web page. Insofar as Offcourtz or a third party as referred to in the Privacy Policy collects personal data from the User using cookies, Offcourtz or this third party processes this personal data in accordance with this Privacy Policy.
          </p>
          
          <p>
            Functional (necessary) cookies are placed via the Offcourtz website, as well as analytical cookies, cookies related to social media options, and tracking cookies for offering relevant content.
          </p>
          
          <p>
            The User can set the browser to not store cookies, to allow or refuse each cookie, or to delete all cookies when closing the browser. Cookies are placed on each computer with which the User visits the website. If the User does not want to receive cookies, the User should adjust the settings on all computers used by the User. If the User refuses and/or deletes cookies, this also affects strictly necessary cookies. This may limit the possibilities of using the websites or parts thereof.
          </p>

          <h2>Types of cookies we use</h2>
          
          <h3>Functional (Necessary) Cookies</h3>
          <p>
            These cookies are essential for the website to function properly. They enable basic functions like page navigation and access to secure areas of the website. The website cannot function properly without these cookies.
          </p>

          <h3>Analytical Cookies</h3>
          <p>
            These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website and services.
          </p>

          <h3>Social Media Cookies</h3>
          <p>
            These cookies are set by social media services that we have added to the website to enable you to share our content with your friends and networks. They are capable of tracking your browser across other sites and building up a profile of your interests.
          </p>

          <h3>Tracking Cookies</h3>
          <p>
            These cookies are used to deliver relevant content to you based on your interests. They may be used by us or third-party advertising partners to build a profile of your interests and show you relevant adverts on other sites.
          </p>

          <h2>Managing your cookie preferences</h2>
          <p>
            Most web browsers allow you to manage your cookie preferences. You can set your browser to refuse cookies, or to alert you when cookies are being sent. The following links provide information on how to modify the cookie settings on some popular browsers:
          </p>
          <ul>
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline">Google Chrome</a></li>
            <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline">Mozilla Firefox</a></li>
            <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline">Safari</a></li>
            <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline">Microsoft Edge</a></li>
          </ul>

          <h2>Contact us</h2>
          <p>
            If you have any questions about our use of cookies, please contact us at <a href="mailto:contact@offcourtz.com" className="text-court-green hover:underline">contact@offcourtz.com</a>.
          </p>

          <p className="text-sm text-muted-foreground mt-8">
            For more information about how we handle your personal data, please see our <Link href="/privacy-policy" className="text-court-green hover:underline">Privacy Policy</Link>.
          </p>
        </article>
      </div>
    </main>
  )
}
