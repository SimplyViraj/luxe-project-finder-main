import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/studio-data";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
export function ProjectGallery({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const categories = [
    "All",
    "Residential",
    "Bedrooms",
    "Kitchens",
    "Pooja Rooms",
    "Commercial",
    "Hospitality",
    "Architecture",
  ];
  const filtered = projects.filter((p) => filter === "All" || p.category === filter);
  const current = lightbox === null ? null : filtered[lightbox];
  const move = (direction: number) =>
    setLightbox((prev) =>
      prev === null ? null : (prev + direction + filtered.length) % filtered.length,
    );
  useEffect(() => {
    if (lightbox === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [lightbox, filtered.length]);
  return (
    <>
      <div className="filter-row" aria-label="Project categories">
        {categories.map((c) => (
          <Button
            key={c}
            variant="ghost"
            className={filter === c ? "filter active" : "filter"}
            onClick={() => {
              setFilter(c);
              setLightbox(null);
            }}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className={compact ? "project-grid compact" : "project-grid"}>
        {filtered.map((p, i) => (
          <article className="project-card" key={p.slug}>
            <div className="image-frame">
              <Link to="/projects/$slug" params={{ slug: p.slug }}>
                <img
                  src={p.image}
                  alt={`${p.title} — generated design inspiration`}
                  width={1536}
                  height={1024}
                  loading="lazy"
                />
              </Link>
              <span className="image-note">DESIGN INSPIRATION</span>
              <Button
                className="expand-button"
                variant="editorial"
                size="icon"
                aria-label={`Expand ${p.title}`}
                onClick={() => setLightbox(i)}
              >
                <Expand size={16} />
              </Button>
            </div>
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="project-info">
              <div>
                <span className="eyebrow">
                  {p.category} · {p.style}
                </span>
                <h3>{p.title}</h3>
              </div>
              <ArrowUpRight size={22} />
            </Link>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state">
          <h3>A new perspective is on its way.</h3>
          <p>Inspiration for this category is not yet available.</p>
          <Button variant="outline" onClick={() => setFilter("All")}>
            View all inspiration
          </Button>
        </div>
      )}
      <Dialog
        open={current !== null}
        onOpenChange={(open) => {
          if (!open) setLightbox(null);
        }}
      >
        <DialogContent className="gallery-dialog">
          {current && (
            <>
              <DialogTitle>{current.title}</DialogTitle>
              <DialogDescription>
                Generated design inspiration · {current.category}
              </DialogDescription>
              <img src={current.image} alt={current.title} />
              <div className="lightbox-actions">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous image"
                  onClick={() => move(-1)}
                >
                  <ChevronLeft />
                </Button>
                <span>
                  {(lightbox ?? 0) + 1} / {filtered.length}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next image"
                  onClick={() => move(1)}
                >
                  <ChevronRight />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
