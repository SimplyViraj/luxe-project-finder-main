import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/studio/common";
import { pageHead } from "@/lib/studio-data";
import { supabase } from "@/integrations/supabase/client";
import { GoogleReviews } from "@/components/studio/google-reviews";
const schema = z.object({
  client_name: z.string().trim().min(2).max(100),
  project_type: z.string().min(1).max(100),
  rating: z.number().int().min(1).max(5),
  review_text: z.string().trim().min(10).max(2000),
});
export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead(
      "Client Experiences",
      "Our approach is built on collaboration and trust. Share your authentic experience with Architectique Interiors.",
    ),
  component: Reviews,
});
function Reviews() {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const { data: reviews = [] } = useQuery({
    queryKey: ["approved-reviews"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("id,client_name,project_type,review_text")
        .eq("approved", true);
      if (error) throw error;
      return data;
    },
  });
  return (
    <>
      <PageIntro
        eyebrow="BUILT ON TRUST"
        title={
          <>
            Client <em>experiences.</em>
          </>
        }
        description="We value the trust our clients place in us and the opportunity to help them shape spaces that reflect their vision."
      />
      <GoogleReviews />
      <section className="section content-section">
        <div className="container trust-section">
          {reviews.length === 0 ? (
            <>
              <div className="quote-icon">“</div>
              <h2>
                Every project begins
                <br />
                with <em>understanding you.</em>
              </h2>
              <p>
                We value client feedback and continually work to make the design experience more
                collaborative and personalised. Verified client testimonials will appear here when
                available.
              </p>
            </>
          ) : (
            reviews.map((r) => (
              <article className="mb-10" key={r.id}>
                <p>“{r.review_text}”</p>
                <h3>{r.client_name}</h3>
                <span className="eyebrow">{r.project_type}</span>
              </article>
            ))
          )}
          <Button variant="studio" size="lg" onClick={() => setShow(!show)}>
            {show ? "Close Review Form" : "Share Your Experience"}
          </Button>
          {show && (
            <form
              className="review-form"
              onSubmit={async (e) => {
                e.preventDefault();
                setMessage("");
                const fd = new FormData(e.currentTarget);
                const result = schema.safeParse({
                  client_name: fd.get("name"),
                  project_type: fd.get("project"),
                  rating: Number(fd.get("rating")),
                  review_text: fd.get("review"),
                });
                if (!result.success) {
                  setMessage(
                    "Please enter your name, project type, rating, and a review of at least 10 characters.",
                  );
                  return;
                }
                setBusy(true);
                const { error } = await supabase
                  .from("testimonials")
                  .insert({ ...result.data, approved: false });
                setBusy(false);
                setMessage(
                  error
                    ? "Your review could not be submitted. Please try again."
                    : "Thank you. Your review has been received and will remain private until approved.",
                );
                if (!error) setShow(false);
              }}
            >
              <label>
                Your name
                <input name="name" required maxLength={100} />
              </label>
              <label>
                Project type
                <select name="project" required>
                  <option value="">Choose a project type</option>
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Architecture</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Your rating
                <select name="rating">
                  <option value="5">5 — Excellent</option>
                  <option value="4">4 — Very good</option>
                  <option value="3">3 — Good</option>
                  <option value="2">2 — Fair</option>
                  <option value="1">1 — Poor</option>
                </select>
              </label>
              <label>
                Your experience
                <textarea rows={5} name="review" required minLength={10} maxLength={2000} />
              </label>
              <p>
                By submitting, you agree that your name, project type, and review may be published
                after moderation.
              </p>
              <Button variant="studio" type="submit" disabled={busy}>
                {busy ? "Submitting…" : "Submit for Review"}
              </Button>
            </form>
          )}
          {message && (
            <p className="mt-6" role="status">
              {message}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
