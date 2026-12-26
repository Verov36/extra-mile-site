import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Accessibility",
  description: "Extra Mile wants this website to work for everyone. What we aim for, the paper and phone options, and how to tell us about a problem.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Accessibility", path: "/accessibility" }]}
        title="Accessibility"
        intro="This site should work for everyone, whether you use a mouse, a keyboard, a screen reader or a phone."
      />
      <section className="container-page">
        <div className="measure prose-em space-y-8 text-ink-soft">
          <div>
            <h2 className="text-[1.4rem] text-ink">What we aim for</h2>
            <p className="mt-2">
              We aim to follow the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA:
              labeled form fields, readable contrast, buttons that say what they do, and pages that
              work with a keyboard alone.
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem] text-ink">Other ways to sign up</h2>
            <p className="mt-2">
              You never have to use the online form. Call{" "}
              <a href={site.phone.href}>{site.phone.display}</a> and a person will sign you up, or
              use the <a href="/claim-a-spot/print">paper sign-up form</a>.
            </p>
          </div>
          <div>
            <h2 className="text-[1.4rem] text-ink">Tell us about a problem</h2>
            <p className="mt-2">
              If something here is hard to use, call or email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>. Tell us the page and what went
              wrong, and we will help you and fix it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
