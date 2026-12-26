import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, OPERATOR_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy | Brine & Batch",
  "What data Brine & Batch collects, why, and how to have it deleted.",
  "/privacy"
);

export default function PrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto space-y-5 text-sm text-stone-700 leading-relaxed">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#223327] tracking-tight">
        Privacy Policy
      </h1>
      <p>You can use every calculator and recipe on this site without an account.</p>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-stone-900">Waitlist email</h2>
        <p>
          If you join the Pro waitlist, we collect your email address, the ferment you were viewing
          and the salt percentage you had set. We use them only to contact you about Brine &amp; Batch
          Pro and to understand which ferments people care about. The legal basis is your consent,
          which you can withdraw at any time. The form is processed for us by Formspree, a company
          based in the United States. We keep your email until you ask us to delete it or the
          waitlist closes.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-stone-900">Saved batches</h2>
        <p>
          Jars you log are stored only in your own browser. They are not sent to us. Clearing your
          browser data deletes them.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-stone-900">Hosting and visitor statistics</h2>
        <p>
          The site is hosted by Vercel, which processes technical data such as IP addresses to
          deliver pages. We use Vercel Web Analytics to count visits. It does not use cookies.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-stone-900">Your rights</h2>
        <p>
          You can ask to see, correct, export or delete your data, and you can complain to your
          local data protection authority.
        </p>
        {(OPERATOR_NAME || CONTACT_EMAIL) && (
          <p>
            Data controller: {OPERATOR_NAME}
            {CONTACT_EMAIL && (
              <>
                {" "}
                (<a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>)
              </>
            )}
          </p>
        )}
      </section>
    </article>
  );
}
