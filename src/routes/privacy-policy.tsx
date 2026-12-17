import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/studio/common";
import { pageHead } from "@/lib/studio-data";
export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How Architectique Interiors handles the personal information you share in a project enquiry.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <>
      <PageIntro
        eyebrow="PRIVACY POLICY"
        title={
          <>
            Your trust.
            <br />
            <em>Our responsibility.</em>
          </>
        }
        description="This notice explains how information shared through this website is used."
      />
      <article className="container legal-content">
        <h2>Information you share</h2>
        <p>
          When you make an enquiry, we collect your name, phone number, optional email, project
          location, design preferences, budget, timeline, and the project details you choose to
          provide.
        </p>
        <h2>How we use information</h2>
        <p>
          Information is used to understand your requirements, respond to your enquiry, and discuss
          relevant design and project services. Please do not include sensitive personal information
          in your message.
        </p>
        <h2>Storage and access</h2>
        <p>
          Enquiries are stored in Supabase and are not publicly readable. Design style preferences
          are kept in memory during your current visit and are not saved in your browser after the
          visit.
        </p>
        <h2>Client reviews</h2>
        <p>
          Submitted reviews are private until approved. If approved, the name, project type, and
          review you submitted may appear on this website.
        </p>
        <h2>Your choices</h2>
        <p>
          To request access, correction, or deletion of your enquiry, or withdraw your permission to
          be contacted, call Architectique Interiors on 08511090263. Retention and deletion requests
          will be discussed with the studio.
        </p>
        <h2>External services</h2>
        <p>
          Calling opens your device's telephone application. Font delivery may use Google Fonts. No
          WhatsApp account, map, or social profile is linked until verified by the business.
        </p>
      </article>
    </>
  );
}
