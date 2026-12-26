import Link from "next/link";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Terms",
  description: "The plain terms for using the Extra Mile website and claiming a founding spot: what is free, what you agree to, and how to stop.",
  path: "/terms",
});

/**
 * DRAFT. Written from what the site already says about the offer (30 days free,
 * no card, month to month, quit anytime). Tyler should confirm it and have it
 * reviewed before launch.
 */
export default function TermsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Terms", path: "/terms" }]}
        title="Terms, in plain terms"
        intro="Short version: looking around is free, claiming a spot is free, and nothing you send us goes out without your OK."
      />
      <section className="container-page">
        <div className="measure prose-em space-y-8 text-ink-soft">
          <div>
            <h2 className="text-[1.4rem] text-ink">Using this website</h2>
            <p className="mt-2">
              This site describes what {site.name} does. We work to keep it accurate, but it is
              general information and details can change. Please don&apos;t misuse the site or send
              false information through the sign-up form.
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem] text-ink">Claiming a spot</h2>
            <p className="mt-2">
              Claiming a spot costs nothing and asks for no card or payment details. It tells us
              you are interested; it does not commit you to pay for anything. By sending the form
              you agree that we may contact you about {site.name} by phone, text or email, using
              the way you told us is best. Message and data rates may apply. Tell us to stop and we
              will.
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem] text-ink">Price, cancelling and refunds</h2>
            <p className="mt-2">
              Founding members get the first {site.offer.trialDays} days free. After that the
              service is one flat monthly rate, month to month, with no contract, and you can quit
              anytime. You will be told the rate, the billing date and how refunds are handled
              before you are charged anything. Questions about a charge go to the phone number or
              email below.
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem] text-ink">Your work stays yours</h2>
            <p className="mt-2">
              Quotes, replies, reports and posts we prepare are drafts until you approve them. You
              decide what goes out, and you are responsible for the prices and promises in what
              you approve. Our <Link href="/privacy">privacy page</Link> covers how we handle what
              you send us.
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem] text-ink">Examples and estimates</h2>
            <p className="mt-2">
              Sample quotes, hours saved and similar figures on this site are examples to show how
              the service works. Your results depend on your business.
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem] text-ink">Questions</h2>
            <p className="mt-2">
              Call <a href={site.phone.href}>{site.phone.display}</a> or email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
