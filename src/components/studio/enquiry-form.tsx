import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy, Printer, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { enquirySchema, type Enquiry } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { services } from "@/lib/studio-data";
import { usePreferences } from "./preferences";
export function EnquiryForm() {
  const { selected } = usePreferences();
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const submit = useServerFn(submitEnquiry);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof enquirySchema>, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      full_name: "",
      phone: "",
      email: "",
      project_type: "",
      location: "",
      preferred_styles: [],
      selected_services: [],
      preferred_rooms: [],
      budget: "",
      timeline: "",
      message: "",
      consent: false,
    },
  });
  const onSubmit = async (values: Enquiry) => {
    setError("");
    try {
      await submit({ data: { ...values, preferred_styles: selected } });
      setSummary(
        `Project enquiry\nName: ${values.full_name}\nPhone: ${values.phone}\nProject: ${values.project_type}\nLocation: ${values.location}\nStyles: ${selected.join(", ") || "Open to guidance"}\nAreas: ${values.preferred_rooms.join(", ")}\nBudget: ${values.budget || "Need guidance"}\nTimeline: ${values.timeline || "To be discussed"}\nNotes: ${values.message}`,
      );
    } catch {
      setError("Your enquiry could not be submitted. Please try again or call 08511090263.");
    }
  };
  if (summary)
    return (
      <div className="enquiry-success" role="status">
        <span className="success-icon">
          <Check />
        </span>
        <span className="eyebrow">A BEAUTIFUL BEGINNING</span>
        <h2>Your enquiry is received.</h2>
        <p>
          Thank you for contacting Architectique Interiors. Our team will review your requirements
          and follow up using the contact details you provided.
        </p>
        <pre>{summary}</pre>
        <div className="form-actions">
          <Button
            variant="outline"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
              } catch {
                setError("Copy is unavailable in this browser. You can select the summary above.");
              }
            }}
          >
            <Copy />
            {copied ? "Copied" : "Copy Summary"}
          </Button>
          <Button variant="outline" onClick={() => window.print()}>
            <Printer />
            Print Summary
          </Button>
        </div>
        {error && <p role="alert">{error}</p>}
      </div>
    );
  return (
    <form className="enquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <span className="eyebrow">YOUR PROJECT, YOUR POSSIBILITIES</span>
      <h2>Tell us what you have in mind.</h2>
      <div className="form-grid">
        <label>
          Full name *
          <input
            {...register("full_name")}
            placeholder="Your full name"
            autoComplete="name"
            maxLength={100}
          />
          {errors.full_name && <span className="field-error">{errors.full_name.message}</span>}
        </label>
        <label>
          Phone number *
          <input
            {...register("phone")}
            placeholder="Your phone number"
            autoComplete="tel"
            type="tel"
            maxLength={20}
          />
          {errors.phone && <span className="field-error">{errors.phone.message}</span>}
        </label>
        <label>
          Email address <span className="optional">(optional)</span>
          <input
            {...register("email")}
            placeholder="you@example.com"
            autoComplete="email"
            type="email"
            maxLength={255}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </label>
        <label>
          Project type *
          <select {...register("project_type")}>
            <option value="">Select project type</option>
            {[
              "Home / Residential",
              "Apartment",
              "Villa",
              "Office / Commercial",
              "Restaurant / Hospitality",
              "Architecture / Construction",
              "Renovation",
              "Other",
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          {errors.project_type && (
            <span className="field-error">{errors.project_type.message}</span>
          )}
        </label>
        <label>
          Project location *
          <input {...register("location")} placeholder="City, state" maxLength={200} />
          {errors.location && <span className="field-error">{errors.location.message}</span>}
        </label>
        <label>
          Approximate budget
          <select {...register("budget")}>
            <option value="">Select budget range</option>
            {[
              "Under ₹3 lakh",
              "₹3–5 lakh",
              "₹5–10 lakh",
              "₹10–20 lakh",
              "₹20 lakh+",
              "Need guidance",
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred service
          <select {...register("selected_services.0")}>
            <option value="">Open to guidance</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
          </select>
        </label>
        <label>
          Expected start date
          <input type="date" {...register("timeline")} />
        </label>
      </div>
      <fieldset>
        <legend>Areas to design</legend>
        <div className="checkbox-grid">
          {[
            "Living room",
            "Bedroom",
            "Kitchen",
            "Wardrobes",
            "Pooja room",
            "Full home",
            "Office",
            "Restaurant",
            "Other",
          ].map((room) => (
            <label key={room}>
              <input type="checkbox" value={room} {...register("preferred_rooms")} />
              {room}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="preferences-summary">
        <span>Preferred design styles</span>
        <p>{selected.length ? selected.join(" · ") : "Open to inspiration"}</p>
        <Link to="/design-styles" className="text-link">
          {selected.length ? "Edit preferences" : "Discover your style"}
          <ArrowUpRight size={15} />
        </Link>
      </div>
      <label>
        Additional notes
        <textarea
          {...register("message")}
          placeholder="Share your vision, requirements, and anything you would like us to know."
          rows={4}
          maxLength={3000}
        />
      </label>
      <label className="consent-label">
        <input type="checkbox" {...register("consent")} />
        <span>
          I agree to be contacted regarding my enquiry and acknowledge the{" "}
          <Link to="/privacy-policy">Privacy Policy</Link>.
        </span>
      </label>
      {errors.consent && <p className="field-error">{errors.consent.message}</p>}
      {error && (
        <p role="alert" className="field-error">
          {error}
        </p>
      )}
      <Button type="submit" variant="studio" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" />
            Sending Enquiry
          </>
        ) : (
          <>
            Submit Enquiry <ArrowUpRight />
          </>
        )}
      </Button>
    </form>
  );
}
