import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Compass } from "lucide-react";
import { PageIntro, FAQ } from "@/components/studio/common";
import { EnquiryForm } from "@/components/studio/enquiry-form";
import { address, phone, pageHead } from "@/lib/studio-data";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Book a Consultation",
      "Discuss your interior design or architecture project with Architectique Interiors in Nellore. Call 08511090263 or send your project enquiry.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="LET'S BEGIN"
        title={
          <>
            Your space.
            <br />
            <em>Our next conversation.</em>
          </>
        }
        description="Whether you are planning a new home, renovating a room, or designing a commercial space, tell us about your project. Let's explore what is possible."
      />
      <section className="section content-section">
        <div className="container contact-layout">
          <aside className="contact-info">
            <span className="eyebrow">LET'S DISCUSS YOUR PROJECT</span>
            <h2>
              Great spaces start
              <br />
              with a conversation.
            </h2>
            <div className="contact-item">
              <span>
                <Phone size={14} />
                CALL US
              </span>
              <a href={`tel:${phone}`}>{phone}</a>
            </div>
            <div className="contact-item">
              <span>
                <MapPin size={14} />
                OUR STUDIO
              </span>
              <p>{address}</p>
            </div>
            <div className="contact-item">
              <span>
                <Compass size={14} />
                SERVICE REGION
              </span>
              <p>
                South India, subject to project requirements, location, and service availability.
              </p>
            </div>
            <p className="contact-note">
              Your enquiry helps us understand your vision. Consultation arrangements, site visits,
              and scope will be discussed personally.
            </p>
          </aside>
          <EnquiryForm />
        </div>
      </section>
      <FAQ />
    </>
  );
}
