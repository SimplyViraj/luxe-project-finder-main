import { StyleQuiz } from "@/components/studio/style-quiz";
import { ProjectMap } from "@/components/studio/project-map";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images, pageHead, styles } from "@/lib/studio-data";
import {
  Stats,
  SectionHeading,
  ServiceCards,
  TextLink,
  Process,
  FAQ,
} from "@/components/studio/common";
import { ProjectGallery } from "@/components/studio/gallery";
import { usePreferences } from "@/components/studio/preferences";
import { StoryScroll, useHeroParallax } from "@/components/studio/story";
import { FeatureCarousel } from "@/components/studio/feature-carousel";
import { GoogleReviews } from "@/components/studio/google-reviews";
import { AboutSequence } from "@/components/studio/about-sequence";
import heroVideo from "@/assets/hero-transformation.mp4.asset.json";
import { useEffect, useRef } from "react";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Interior Designers in Nellore",
      "Architectique Interiors provides residential and commercial interior design, modular kitchens, wardrobes, architecture-related services, and construction management in Nellore, Andhra Pradesh.",
    ),
  component: Home,
});
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (preference.matches) {
        video.pause();
        video.removeAttribute("autoplay");
      } else {
        video.play().catch(() => {});
      }
    };
    apply();
    preference.addEventListener("change", apply);
    return () => preference.removeEventListener("change", apply);
  }, []);
  return (
    <video
      ref={ref}
      className="hero-image"
      src={heroVideo.url}
      poster={images.living}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="A home transforming from construction site to finished luxury interior — illustrative design inspiration"
    />
  );
}
function Home() {
  const { toggle, selected } = usePreferences();
  useHeroParallax();
  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="container hero-inner">
          {/* <span className="eyebrow">ARCHITECTURE · INTERIORS · CONSTRUCTION</span> */}
          <h1>Architectique Interiors</h1>
          {/* <div className="hero-actions">
            <Button variant="studio" size="lg" asChild>
              <Link to="/services">
                Explore Our Services <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="editorial" size="lg" asChild>
              <Link to="/contact">
                Discuss Your Project <ArrowUpRight />
              </Link>
            </Button>
          </div> */}
          {/* <div className="hero-proof">
            15+ Years of Experience <span /> 250+ Projects Handed Over
          </div> */}
        </div>
        {/* <div className="container hero-bottom">
          <span className="hero-scroll">
            <span /> SPACES WITH PURPOSE. DESIGN WITH SOUL.
          </span>
          <span className="photo-credit">ILLUSTRATIVE DESIGN INSPIRATION</span>
        </div> */}
      </section>
      <Stats />
      <AboutSequence />
      <FeatureCarousel />
      <section className="section">
        <div className="container about-preview">
          <div className="about-visual">
            <img
              src={images.villa}
              width={1536}
              height={1024}
              loading="lazy"
              alt="Contemporary tropical villa — illustrative design inspiration"
            />
            <span className="image-note">DESIGN INSPIRATION</span>
          </div>
          <div className="about-content">
            <span className="eyebrow">ABOUT ARCHITECTIQUE</span>
            <h2>
              Spaces that tell
              <br />
              <em>your story.</em>
            </h2>
            <p>Every space has a story. We help you bring yours to life.</p>
            <p>
              Led by Sumanth, Architectique Interiors brings over 15 years of experience to
              architecture, interior design, and construction-related services. With 250+ projects
              handed over, our focus is on thoughtful design, functional planning, and personalised
              solutions.
            </p>
            <p>
              From dream homes to inspiring workplaces, we combine creative ideas with practical
              considerations to create spaces that are beautiful, comfortable, and distinctly yours.
            </p>
            <TextLink to="/about">Discover Our Story</TextLink>
          </div>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <SectionHeading
            eyebrow="OUR EXPERTISE"
            title={
              <>
                Complete design solutions.
                <br />
                <em>For every space.</em>
              </>
            }
            description="From architectural planning to the finishing details, a considered approach to everything your space can be."
            action={<TextLink to="/services">Explore All Services</TextLink>}
          />
          <ServiceCards limit={6} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="FIND YOUR AESTHETIC"
            title={
              <>
                Discover your <em>design style.</em>
              </>
            }
            description="A reflection of you. Explore design directions and find the aesthetic that feels right for your space."
            action={<TextLink to="/design-styles">Explore All Styles</TextLink>}
          />
          <div className="style-grid">
            {styles.slice(0, 4).map((s) => (
              <article
                className={selected.includes(s.name) ? "style-card selected" : "style-card"}
                key={s.name}
              >
                <div className="image-frame">
                  <Link to="/design-styles">
                    <img
                      src={s.image}
                      alt={`${s.name} palette inspiration, illustrative image`}
                      width={1536}
                      height={1024}
                      loading="lazy"
                    />
                  </Link>
                  <span className="image-note">DESIGN INSPIRATION</span>
                </div>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <Button
                  variant="link"
                  onClick={() => toggle(s.name)}
                  className="px-0 mt-2 text-[10px]"
                >
                  {selected.includes(s.name) ? "Style Selected" : "Choose This Style"}
                  <ArrowUpRight size={14} />
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
      <StyleQuiz />
      <section className="section project-section">
        <div className="container">
          <SectionHeading
            eyebrow="A WORLD OF POSSIBILITIES"
            title={
              <>
                Selected <em>design inspiration.</em>
              </>
            }
            description="Ideas for homes, workspaces, and environments that leave a lasting impression. Illustrative concepts, not completed client projects."
            action={<TextLink to="/projects">View All Inspiration</TextLink>}
          />
          <ProjectGallery compact />
        </div>
      </section>
      <StoryScroll />
      <ProjectMap />
      <Process />
      <section className="section">
        <div className="container trust-section">
          <span className="eyebrow">EXPERIENCE. CARE. COLLABORATION.</span>
          <h2>
            Thoughtful design.
            <br />
            <em>Meaningful results.</em>
          </h2>
          <p>
            We take the time to understand your requirements, lifestyle, design preferences, and
            practical needs. Experience-led planning, personalised solutions, attention to
            materials, and coordinated design come together in every conversation.
          </p>
          <TextLink to="/about">The Architectique Approach</TextLink>
        </div>
      </section>
      <section className="section services-section">
        <div className="container trust-section">
          <span className="eyebrow">BUILT ON TRUST</span>
          <h2>
            Inspired by spaces.
            <br />
            <em>Connected by people.</em>
          </h2>
          <p>
            Every project begins with understanding your vision. We value client feedback and
            continually work to make the design experience more collaborative and personalised.
          </p>
          <TextLink to="/reviews">Share Your Experience</TextLink>
        </div>
      </section>
      <GoogleReviews />
      <FAQ />
    </>
  );
}
