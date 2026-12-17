import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { faq, images, process, services } from "@/lib/studio-data";
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}
export function TextLink({
  to,
  children,
}: {
  to: "/about" | "/services" | "/design-styles" | "/projects" | "/reviews" | "/contact";
  children: ReactNode;
}) {
  return (
    <Link to={to} className="text-link">
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
}) {
  return (
    <section className="page-intro container">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{eyebrow}</span>
      </div>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function Stats() {
  return (
    <section className="stats-band">
      <div className="container stats-grid">
        <div>
          <strong>
            15<span>+</span>
          </strong>
          <span>YEARS OF EXPERIENCE</span>
        </div>
        <div>
          <strong>
            250<span>+</span>
          </strong>
          <span>PROJECTS HANDED OVER</span>
        </div>
        <div>
          <strong className="region-stat">South India</strong>
          <span>THOUGHTFULLY SERVED</span>
        </div>
      </div>
    </section>
  );
}
const coreServices = [
  { slug: "architecture", title: "Architecture", image: images.villa },
  { slug: "residential-interiors", title: "Interiors", image: images.living },
  { slug: "construction-management", title: "Construction", image: images.kitchen },
];
export function CoreServices() {
  return (
    <section className="section core-services">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title={
            <>
              Three disciplines.
              <br />
              <em>One considered whole.</em>
            </>
          }
          description="Architecture, interiors, and construction — planned together so nothing is left to chance."
        />
        <div className="core-grid">
          {coreServices.map((item) => {
            const service = services.find((s) => s.slug === item.slug);
            if (!service) return null;
            return (
              <Link
                className="core-card"
                key={item.slug}
                to="/services/$slug"
                params={{ slug: item.slug }}
              >
                <div className="image-frame">
                  <img
                    src={item.image}
                    alt={`${item.title} — generated design inspiration`}
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                </div>
                <div className="core-card-body">
                  <h3>{item.title}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function ServiceCards({ limit }: { limit?: number }) {
  return (
    <div className="service-grid">
      {services.slice(0, limit).map((service, i) => (
        <Link
          className="service-card"
          key={service.slug}
          to="/services/$slug"
          params={{ slug: service.slug }}
        >
          <div className="image-frame">
            <img
              src={service.image}
              alt={`${service.title} — illustrative design inspiration`}
              width={1536}
              height={1024}
              loading="lazy"
            />
            <span className="image-note">DESIGN INSPIRATION</span>
          </div>
          <div className="service-card-content">
            <span className="card-number">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.short}</p>
            </div>
            <ArrowUpRight size={21} />
          </div>
        </Link>
      ))}
    </div>
  );
}
export function Process() {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeading
          eyebrow="OUR PROCESS"
          title={
            <>
              From first conversation
              <br />
              to finished space.
            </>
          }
        />
        <div className="process-grid">
          {process.map((step, i) => (
            <div key={step}>
              <span>0{i + 1}</span>
              <h3>{step}</h3>
              <p>
                {
                  [
                    "Your vision, lifestyle, requirements, and aspirations.",
                    "Understanding the space and its possibilities.",
                    "Exploring layouts, materials, lighting, and details.",
                    "Aligning scope, materials, and execution considerations.",
                    "Site review and support within the agreed project scope.",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section">
      <div className="container faq-layout">
        <SectionHeading
          eyebrow="A LITTLE CLARITY"
          title={
            <>
              Good design begins
              <br />
              with good questions.
            </>
          }
        />
        <div className="faq-list">
          {faq.map(([question, answer], i) => (
            <div className="faq-item" key={question}>
              <Button
                variant="ghost"
                className="faq-question"
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {question}
                {open === i ? <Minus size={16} /> : <Plus size={16} />}
              </Button>
              <div
                id={`faq-${i}`}
                className="faq-answer"
                data-open={open === i}
                aria-hidden={open !== i}
              >
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
