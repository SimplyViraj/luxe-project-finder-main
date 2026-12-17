import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Stats, Process } from "@/components/studio/common";
import { images, pageHead } from "@/lib/studio-data";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Our Story",
      "Meet Sumanth and the thoughtful design approach behind Architectique Interiors, serving Nellore and South India.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        eyebrow="OUR STORY"
        title={
          <>
            Architecture. Interiors.
            <br />
            <em>Innovation.</em>
          </>
        }
        description="Architectural thinking, creative interior design, and coordinated project services. A considered approach to the spaces you call your own."
      />
      <div className="cover-wrap">
        <img
          className="page-cover"
          src={images.villa}
          alt="Illustrative contemporary villa architecture"
          width={1536}
          height={1024}
        />
        <span className="image-note">DESIGN INSPIRATION</span>
      </div>
      <Stats />
      <section className="section">
        <div className="container story-grid">
          <div>
            <span className="eyebrow">THE ARCHITECTIQUE PHILOSOPHY</span>
            <h2>
              Every successful space
              <br />
              starts with <em>an idea.</em>
            </h2>
            <p>
              Our approach begins by listening to the people who will use the space, understanding
              their aspirations, and exploring ways to make their vision work in practice.
            </p>
            <p>
              We bring together design exploration, space planning, material considerations, and
              project coordination to help clients make informed decisions throughout their design
              journey.
            </p>
          </div>
          <div>
            <span className="eyebrow">FOUNDER & LEAD PROFESSIONAL</span>
            <h2>Meet Sumanth.</h2>
            <p>
              Architectique Interiors is led by Sumanth, who brings over 15 years of experience to
              architecture, interior design, and construction-related projects.
            </p>
            <p>
              With 250+ projects handed over, Sumanth's professional approach is centred on
              understanding client needs, thoughtful planning, and creating spaces that combine
              visual appeal with functionality.
            </p>
            <p>
              His role is to guide the design vision and help clients explore solutions suited to
              their project requirements.
            </p>
          </div>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <span className="eyebrow">WHAT GUIDES US</span>
          <div className="values-grid">
            <div>
              <h3>Our mission</h3>
              <p>
                To create inspiring, functional, and thoughtfully designed spaces that reflect each
                client's vision.
              </p>
            </div>
            <div>
              <h3>Our vision</h3>
              <p>
                To build lasting client relationships through creative design, considered planning,
                and personalised service.
              </p>
            </div>
            <div>
              <h3>Our values</h3>
              <p>
                Creativity. Functionality. Attention to detail. Client collaboration. Practical
                planning. Clear communication.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Process />
      <section className="section">
        <div className="container trust-section">
          <span className="eyebrow">ROOTED IN NELLORE. REACHING FURTHER.</span>
          <h2>
            Serving <em>South India.</em>
          </h2>
          <p>
            Architectique Interiors provides project-related services across South India, subject to
            project requirements, location, and service availability. Contact our team to discuss
            your location and project scope.
          </p>
        </div>
      </section>
    </>
  );
}
