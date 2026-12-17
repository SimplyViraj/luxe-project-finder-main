import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, SectionHeading } from "@/components/studio/common";
import { projects, pageHead } from "@/lib/studio-data";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Inspiration not found",
      loaderData?.description ?? "Architectique Interiors design inspiration.",
    ),
  component: ProjectDetail,
});
function ProjectDetail() {
  const p = Route.useLoaderData();
  return (
    <>
      <PageIntro eyebrow="DESIGN INSPIRATION" title={p.title} description={p.description} />
      <div className="cover-wrap">
        <img
          className="page-cover"
          src={p.image}
          alt={`${p.title} — generated concept`}
          width={1536}
          height={1024}
        />
        <span className="image-note">GENERATED DESIGN INSPIRATION · NOT A COMPLETED PROJECT</span>
      </div>
      <section className="section">
        <div className="container story-grid">
          <div>
            <span className="eyebrow">THE CONCEPT</span>
            <h2>
              A balance of beauty
              <br />
              and <em>everyday living.</em>
            </h2>
            <p>
              {p.description} This illustrative concept explores how thoughtful proportions, natural
              materials, and careful lighting can transform the atmosphere of a space.
            </p>
            <p>
              These images are generated design inspiration. No client, location, or completion
              history is claimed.
            </p>
            <Button variant="studio" size="lg" asChild>
              <Link to="/contact">
                Create a Space Like This <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div>
            <span className="eyebrow">CONCEPT DETAILS</span>
            <ul className="inclusion-list">
              <li>Category: {p.category}</li>
              <li>Design style: {p.style}</li>
              <li>Location: Illustrative concept; no client location</li>
              <li>Palette: Warm neutrals, natural stone, wood</li>
              <li>Focus: Natural light, spatial flow, considered materials</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <SectionHeading eyebrow="MORE POSSIBILITIES" title="Related inspiration" />
          <div className="service-grid">
            {projects
              .filter((project) => project.slug !== p.slug)
              .map((project) => (
                <Link
                  className="service-card"
                  key={project.slug}
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                >
                  <div className="image-frame">
                    <img
                      src={project.image}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      alt={`${project.title} generated inspiration`}
                    />
                    <span className="image-note">DESIGN INSPIRATION</span>
                  </div>
                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <ArrowUpRight size={18} />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
