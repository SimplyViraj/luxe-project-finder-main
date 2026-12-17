import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/studio/common";
import { pageHead } from "@/lib/studio-data";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions",
      "Website use, design inspiration, and project scope terms for Architectique Interiors.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <>
      <PageIntro
        eyebrow="TERMS & CONDITIONS"
        title={
          <>
            Clear expectations.
            <br />
            <em>Better collaboration.</em>
          </>
        }
        description="Please read these terms when exploring our website or submitting an enquiry."
      />
      <article className="container legal-content">
        <h2>Website information</h2>
        <p>
          This website introduces Architectique Interiors' services. Content is informational and
          does not constitute a binding quote, agreement, or guarantee.
        </p>
        <h2>Design inspiration</h2>
        <p>
          Images identified as design inspiration are illustrative generated concepts, not
          photographs of completed Architectique Interiors client projects. They do not imply a
          client location, completed scope, or guaranteed result.
        </p>
        <h2>Enquiries and consultations</h2>
        <p>
          An enquiry starts a discussion and does not confirm a booking or service agreement.
          Consultation arrangements and site visits are subject to mutual confirmation.
        </p>
        <h2>Project scope and availability</h2>
        <p>
          Design, coordination, construction management, costs, materials, timelines, and
          responsibilities depend on the agreed project scope. Service availability across South
          India depends on location and requirements. Regulated architectural services are subject
          to applicable professional requirements.
        </p>
        <h2>Reviews</h2>
        <p>
          Share only your genuine experience. Reviews are subject to moderation and are not
          published automatically. Do not include confidential information or content you do not
          have permission to share.
        </p>
        <h2>Contact</h2>
        <p>
          For questions about these terms or a proposed project, contact Architectique Interiors at
          08511090263.
        </p>
      </article>
    </>
  );
}
