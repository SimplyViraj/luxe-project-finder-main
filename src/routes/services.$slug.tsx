import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, SectionHeading, FAQ } from "@/components/studio/common";
import { services, pageHead } from "@/lib/studio-data";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Service not found",
      loaderData?.description ?? "Explore Architectique Interiors services.",
    ),
  component: ServiceDetail,
});
function ServiceDetail() {
  const service = Route.useLoaderData();
  return (
    <>
      <PageIntro eyebrow="OUR SERVICES" title={service.title} description={service.description} />
      <div className="cover-wrap">
        <img
          className="page-cover"
          src={service.image}
          alt={`${service.title} illustrative design inspiration`}
          width={1536}
          height={1024}
        />
        <span className="image-note">DESIGN INSPIRATION</span>
      </div>
      <section className="section">
        <div className="container service-detail-layout">
          <div>
            <span className="eyebrow">CONSIDERED IN EVERY DETAIL</span>
            <h2>{service.short}</h2>
            <p>
              A personalised approach to planning, material selection, and design coordination.
              Together, we explore solutions that balance visual appeal, everyday functionality, and
              your project's practical requirements.
            </p>
            <p>
              Our services and execution responsibilities are defined in the agreed project scope.
              We will help you understand the next steps during your consultation.
            </p>
            <Button asChild variant="studio" size="lg">
              <Link to="/contact">
                Enquire About This Service <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div>
            <span className="eyebrow">WHAT WE CAN EXPLORE</span>
            <h2>Service inclusions</h2>
            <ul className="inclusion-list">
              {service.items.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <SectionHeading eyebrow="CONNECTED EXPERTISE" title="You may also be interested in" />
          <div className="service-grid">
            {services
              .filter((s) => s.slug !== service.slug)
              .slice(0, 3)
              .map((s) => (
                <Link
                  className="service-card"
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                >
                  <div className="image-frame">
                    <img
                      src={s.image}
                      alt={`${s.title} inspiration`}
                      width={1536}
                      height={1024}
                      loading="lazy"
                    />
                    <span className="image-note">DESIGN INSPIRATION</span>
                  </div>
                  <div className="service-card-content">
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.short}</p>
                    </div>
                    <ArrowUpRight />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <FAQ />
    </>
  );
}
