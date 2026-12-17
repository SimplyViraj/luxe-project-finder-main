import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

const frameModules = import.meta.glob<string>("@/assets/about-sequence/frame-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const frames = Object.keys(frameModules)
  .sort()
  .map((path) => frameModules[path])
  .filter((src): src is string => typeof src === "string");
// These approximate the architecture, construction, and interior transitions in the supplied clip.
const videoPhaseStops = [0, 1 / 3, 0.63, 1];
const preloadAhead = 12;
const retainBehind = 4;

export function AboutSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!section || !canvas || !context || frames.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;
    let activeFrameIndex = 0;
    let scrollDirection = 1;
    let renderedFrameIndex = -1;
    const preloadedFrames = new Map<number, HTMLImageElement>();

    const drawFrame = (index: number) => {
      const image = preloadedFrames.get(index);
      if (!image?.complete || image.naturalWidth === 0) return;

      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(bounds.width * pixelRatio));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio));
      const resized = canvas.width !== width || canvas.height !== height;
      if (!resized && renderedFrameIndex === index) return;

      if (resized) {
        canvas.width = width;
        canvas.height = height;
      }

      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.clearRect(0, 0, width, height);

      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const focusX = window.matchMedia("(max-width: 767px)").matches ? 0.54 : 0.5;
      context.drawImage(
        image,
        (width - drawWidth) * focusX,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );
      renderedFrameIndex = index;
    };

    const updatePreloadWindow = (center: number) => {
      if (center !== activeFrameIndex) {
        scrollDirection = center > activeFrameIndex ? 1 : -1;
        activeFrameIndex = center;
      }

      const first = Math.max(
        0,
        center - (scrollDirection > 0 ? retainBehind : preloadAhead),
      );
      const last = Math.min(
        frames.length - 1,
        center + (scrollDirection > 0 ? preloadAhead : retainBehind),
      );

      for (const [index, image] of preloadedFrames) {
        if (index < first || index > last) {
          image.onload = null;
          image.onerror = null;
          image.removeAttribute("src");
          preloadedFrames.delete(index);
        }
      }

      const prioritizedIndices = [center];
      for (let distance = 1; distance <= preloadAhead; distance += 1) {
        prioritizedIndices.push(center + scrollDirection * distance);
      }
      for (let distance = 1; distance <= retainBehind; distance += 1) {
        prioritizedIndices.push(center - scrollDirection * distance);
      }

      prioritizedIndices.forEach((index) => {
        if (index < first || index > last || preloadedFrames.has(index)) return;
        const src = frames[index];
        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (activeFrameIndex === index) drawFrame(index);
        };
        image.onerror = () => console.error(`Failed to preload about sequence frame: ${src}`);
        preloadedFrames.set(index, image);
        image.src = src;
      });
    };

    const updateFrame = () => {
      animationFrame = 0;
      const progressIndicator = progressRef.current;
      if (!progressIndicator) return;

      const scrollableDistance = section.offsetHeight - window.innerHeight;
      const progress = reducedMotion.matches || scrollableDistance <= 0
        ? 0
        : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / scrollableDistance));

      const phaseProgress = progress * 3;
      const phaseIndex = Math.min(2, Math.floor(phaseProgress));
      const progressWithinPhase = phaseProgress - phaseIndex;
      const videoProgress =
        videoPhaseStops[phaseIndex] +
        (videoPhaseStops[phaseIndex + 1] - videoPhaseStops[phaseIndex]) * progressWithinPhase;
      const frameIndex = reducedMotion.matches
        ? frames.length - 1
        : Math.round(videoProgress * (frames.length - 1));
      progressIndicator.style.transform = `scaleX(${progress})`;
      updatePreloadWindow(frameIndex);
      drawFrame(frameIndex);
    };

    const scheduleUpdate = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateFrame);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      preloadedFrames.forEach((image) => {
        image.onload = null;
        image.onerror = null;
        image.removeAttribute("src");
      });
      preloadedFrames.clear();
    };
  }, []);

  if (frames.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="about-sequence"
      aria-labelledby="about-sequence-title"
    >
      <div className="about-sequence__sticky">
        <canvas
          ref={canvasRef}
          className="about-sequence__frame"
          aria-hidden="true"
          role="presentation"
        >
          <img src={frames[frames.length - 1]} alt="" />
        </canvas>
        <div className="about-sequence__shade" aria-hidden="true" />
        <div className="container about-sequence__content">
          <span className="eyebrow">WHAT WE DO · ARCHITECTIQUE INTERIORS</span>
          <h2 id="about-sequence-title">
            From first lines
            <br />
            to <em>feeling at home.</em>
          </h2>
          <p>
            Architecture, interiors, and construction guidance — thoughtfully brought together
            around the way you want to live.
          </p>
          <Link className="about-sequence__link" to="/services">
            Explore our services <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="about-sequence__footer">
          <span className="about-sequence__scroll">
            Scroll to explore <ArrowDown size={14} />
          </span>
          <span className="about-sequence__caption">
            Illustrative design sequence · concept imagery
          </span>
        </div>
        <div className="about-sequence__progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </section>
  );
}
