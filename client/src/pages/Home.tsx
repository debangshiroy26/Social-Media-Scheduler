import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Home/Navbar";
import Hero from "../components/Home/Hero";
import Features from "../components/Home/Features";
import HowItWorks from "../components/Home/HowItWorks";
import Testimonials from "../components/Home/Testimonials";
import Pricing from "../components/Home/Pricing";
import CTA from "../components/Home/CTA";
import Footer from "../components/Home/Footer";

gsap.registerPlugin(ScrollTrigger);

interface ColorBand {
  id: string;
  canvas: string;
  ink: string;
  muted: string;
  rule: string;
}

const BANDS: ColorBand[] = [
  {
    id: "band-hero",
    canvas: "#F5F3EE",
    ink: "#171717",
    muted: "#777570",
    rule: "rgba(23,23,23,0.12)",
  },
  {
    id: "features",
    canvas: "#171717",
    ink: "#F5F3EE",
    muted: "#9C9991",
    rule: "rgba(245,243,238,0.14)",
  },
  {
    id: "how-it-works",
    canvas: "#F5F3EE",
    ink: "#171717",
    muted: "#85837E",
    rule: "rgba(23,23,23,0.14)",
  },
  {
    id: "band-testimonials",
    canvas: "#FFFFFF",
    ink: "#171717",
    muted: "#85837E",
    rule: "rgba(23,23,23,0.12)",
  },
  {
    id: "pricing",
    canvas: "#F5F3EE",
    ink: "#171717",
    muted: "#85837E",
    rule: "rgba(23,23,23,0.14)",
  },
  {
    id: "band-cta",
    canvas: "#171717",
    ink: "#F5F3EE",
    muted: "#9C9991",
    rule: "rgba(245,243,238,0.14)",
  },
  {
    id: "band-footer",
    canvas: "#F5F3EE",
    ink: "#171717",
    muted: "#85837E",
    rule: "rgba(23,23,23,0.14)",
  },
];

export default function Landing() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Seed initial canvas custom properties immediately before first paint frame
    const first = BANDS[0];
    root.style.setProperty("--page-canvas", first.canvas);
    root.style.setProperty("--page-ink", first.ink);
    root.style.setProperty("--page-muted", first.muted);
    root.style.setProperty("--page-rule", first.rule);
    root.style.backgroundColor = first.canvas;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation inside landing page
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || href === "#" || href === "/#") return;
      const section = document.querySelector(href);
      if (section) {
        e.preventDefault();
        lenis.scrollTo(section as HTMLElement, { offset: 0 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Coordinated scrubbed background + ink + rule interpolation between every adjacent section
    const ctx = gsap.context(() => {
      for (let i = 1; i < BANDS.length; i++) {
        const prev = BANDS[i - 1];
        const next = BANDS[i];
        const triggerEl = document.getElementById(next.id);
        if (!triggerEl) continue;

        gsap.fromTo(
          root,
          {
            backgroundColor: prev.canvas,
            "--page-canvas": prev.canvas,
            "--page-ink": prev.ink,
            "--page-muted": prev.muted,
            "--page-rule": prev.rule,
          },
          {
            backgroundColor: next.canvas,
            "--page-canvas": next.canvas,
            "--page-ink": next.ink,
            "--page-muted": next.muted,
            "--page-rule": next.rule,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: triggerEl,
              // Start morphing before the next section arrives and settle cleanly as it establishes
              start: next.id === "band-footer" ? "top 95%" : "top 92%",
              end: next.id === "band-footer" ? "top 45%" : "top 18%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    }, root);

    // Refresh once pinned child sections (Features & HowItWorks) & assets finish mounting
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    const settleTimer = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: "#F5F3EE",
        ["--page-canvas" as string]: "#F5F3EE",
        ["--page-ink" as string]: "#171717",
        ["--page-muted" as string]: "#777570",
        ["--page-rule" as string]: "rgba(23,23,23,0.12)",
      }}
      className="min-h-screen font-sans overflow-x-clip text-[var(--page-ink)]"
    >
      <Navbar />
      <main>
        <div id="band-hero">
          <Hero />
        </div>
        <Features />
        <HowItWorks />
        <div id="band-testimonials">
          <Testimonials />
        </div>
        <Pricing />
        <div id="band-cta">
          <CTA />
        </div>
      </main>
      <div id="band-footer">
        <Footer />
      </div>
    </div>
  );
}
