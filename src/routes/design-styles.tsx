import { StyleQuiz } from "@/components/studio/style-quiz";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PageIntro } from "@/components/studio/common";
import { usePreferences } from "@/components/studio/preferences";
import { styles, pageHead } from "@/lib/studio-data";
export const Route = createFileRoute("/design-styles")({
  head: () =>
    pageHead(
      "Discover Your Design Style",
      "Explore eight interior design directions, select your favourites and share your preferences with Architectique Interiors.",
    ),
  component: DesignStyles,
});
function DesignStyles() {
  const { selected, toggle, clear } = usePreferences();
  const [view, setView] = useState<(typeof styles)[number] | null>(null);
  const [filter, setFilter] = useState("All Styles");
  const visible = styles.filter((s) => filter !== "My Preferences" || selected.includes(s.name));
  return (
    <>
      <PageIntro
        eyebrow="FIND YOUR AESTHETIC"
        title={
          <>
            Discover your
            <br />
            <em>design style.</em>
          </>
        }
        description="Every space tells a story. Explore the design directions that inspire you, select your favourites, and share your preferences with Architectique Interiors."
      />
      <StyleQuiz />
      <section className="section content-section">
        <div className="container">
          <div className="filter-row">
            {["All Styles", "My Preferences"].map((f) => (
              <Button
                variant="ghost"
                className={filter === f ? "filter active" : "filter"}
                key={f}
                onClick={() => setFilter(f)}
              >
                {f}
                {f === "My Preferences" && ` (${selected.length})`}
              </Button>
            ))}
          </div>
          <div className="style-grid">
            {visible.map((s) => (
              <article
                className={selected.includes(s.name) ? "style-card selected" : "style-card"}
                key={s.name}
              >
                <div className="image-frame">
                  <img
                    src={s.image}
                    alt={`Illustrative material and atmosphere inspiration for ${s.name}`}
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <span className="image-note">ILLUSTRATIVE INSPIRATION</span>
                  {selected.includes(s.name) && (
                    <span className="selection-check">
                      <Check size={16} />
                    </span>
                  )}
                </div>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <div className="style-actions">
                  <Button variant="link" onClick={() => setView(s)}>
                    View Style <ArrowUpRight size={13} />
                  </Button>
                  <Button
                    variant="ghost"
                    aria-pressed={selected.includes(s.name)}
                    onClick={() => toggle(s.name)}
                  >
                    {selected.includes(s.name) ? <Check size={13} /> : <Plus size={13} />}{" "}
                    {selected.includes(s.name) ? "Selected" : "Add to Preferences"}
                  </Button>
                </div>
              </article>
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-state">
              <h3>Your style story starts here.</h3>
              <p>You haven't selected any design styles yet.</p>
              <Button variant="outline" onClick={() => setFilter("All Styles")}>
                Explore All Styles
              </Button>
            </div>
          )}
        </div>
        <div className="selection-bar">
          <div className="container selection-inner">
            <div>
              <span className="eyebrow">YOUR DESIGN PREFERENCES</span>
              <p>
                {selected.length
                  ? `${selected.length} style${selected.length > 1 ? "s" : ""} selected`
                  : "Choose the styles that feel like you."}
              </p>
            </div>
            <Button variant="ghost" onClick={clear} disabled={!selected.length}>
              <X size={14} />
              Clear
            </Button>
            <Button asChild variant="studio" size="lg">
              <Link to="/contact">
                Continue to Project Enquiry <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <Dialog
        open={view !== null}
        onOpenChange={(open) => {
          if (!open) setView(null);
        }}
      >
        <DialogContent>
          {view && (
            <>
              <DialogTitle className="font-display text-2xl">{view.name}</DialogTitle>
              <DialogDescription>{view.description}</DialogDescription>
              <img
                className="style-dialog-image"
                src={view.image}
                alt={`${view.name} illustrative design inspiration`}
              />
              <p className="text-xs text-muted-foreground">
                Illustrative design inspiration, not a completed client project.
              </p>
              <Button variant="studio" onClick={() => toggle(view.name)}>
                {selected.includes(view.name) ? "Remove from Preferences" : "Add to My Preferences"}
                <Plus />
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
