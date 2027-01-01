import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AIGeneratorStage,
  AnalyticsStage,
  HashtagStage,
  InstantPublishStage,
  MultiPlatformStage,
  SmartSchedulingStage,
} from "./Features/FeatureStages";

gsap.registerPlugin(ScrollTrigger);

/**
 * Exact original 6 features — titles, descriptions, count (N = 6),
 * and original ordering preserved verbatim.
 */
const ORIGINAL_FEATURES = [
  {
    num: "01",
    title: "Smart Scheduling",
    description:
      "Queue posts across all platforms with a single click. Set it once and let us handle the rest.",
    Component: SmartSchedulingStage,
  },
  {
    num: "02",
    title: "AI Content Generator",
    description:
      "Generate on-brand captions and stunning images with our built-in AI. Never stare at a blank page again.",
    Component: AIGeneratorStage,
  },
  {
    num: "03",
    title: "Activity Dashboard",
    description:
      "Get a bird's eye view of all published posts, scheduled content, and engagement activity in one place.",
    Component: AnalyticsStage,
  },
  {
    num: "04",
    title: "Multi-Platform",
    description:
      "Connect Twitter, LinkedIn, Facebook, and Instagram. Post everywhere from one unified workspace.",
    Component: MultiPlatformStage,
  },
  {
    num: "05",
    title: "Instant Publishing",
    description:
      "Need to go live now? Publish immediately or schedule for peak engagement times with full timezone support.",
    Component: InstantPublishStage,
  },
  {
    num: "06",
    title: "Hashtag Suggestions",
    description:
      "Get AI-powered hashtag suggestions to reach a wider audience.",
    Component: HashtagStage,
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
      if (stages.length === 0) return;

      // Initial deterministic state matching Ofici Studio's per-card 3D perspective drum
      stages.forEach((el, i) =>
        gsap.set(el, {
          transformPerspective: 1100,
          transformOrigin: "center center",
          autoAlpha: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 120,
          z: i === 0 ? 0 : -140,
          rotationX: i === 0 ? 0 : -42,
          rotationY: i === 0 ? 0 : -8,
          rotationZ: i === 0 ? 0 : -1.8,
          scale: i === 0 ? 1 : 0.94,
        }),
      );

      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, {
          scaleX: 1 / ORIGINAL_FEATURES.length,
          transformOrigin: "left center",
        });
      }

      const stepStarts = [0, 0.82, 1.64, 2.46, 3.28, 4.1];
      const totalDuration = 4.6;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: "+=460%",
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const t = self.progress * totalDuration;
            let idx = 0;
            for (let s = 1; s < stepStarts.length; s += 1) {
              if (t >= stepStarts[s] - 0.04) idx = s;
            }
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      // Continuous hairline scroll progress indicator across all 6 stages
      if (progressBarRef.current) {
        tl.to(
          progressBarRef.current,
          { scaleX: 1, ease: "none", duration: totalDuration },
          0,
        );
      }

      // Subtle Ofici "How we do it" opening editorial settle on Stage 01
      tl.fromTo(
        stages[0],
        {
          rotationY: -12,
          rotationX: 6,
          rotationZ: -2,
          scale: 0.96,
        },
        {
          rotationY: 0,
          rotationX: 0,
          rotationZ: 0,
          scale: 1,
          duration: 0.44,
          ease: "power2.out",
        },
        0,
      );

      // Exact overlapping Ofici 3D perspective transitions across all 6 stages
      for (let i = 1; i < stages.length; i += 1) {
        const at = stepStarts[i] ?? i * 0.82;
        const transitionStart = at - 0.16;

        tl.to(
          stages[i - 1],
          {
            autoAlpha: 0,
            y: -115,
            z: -140,
            rotationX: 42,
            rotationY: 6,
            rotationZ: 1.5,
            scale: 0.94,
            duration: 0.64,
            ease: "power2.inOut",
          },
          transitionStart,
        ).fromTo(
          stages[i],
          {
            autoAlpha: 0,
            y: 120,
            z: -140,
            rotationX: -42,
            rotationY: -8,
            rotationZ: -1.8,
            scale: 0.94,
          },
          {
            autoAlpha: 1,
            y: 0,
            z: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            scale: 1,
            duration: 0.64,
            ease: "power2.inOut",
            immediateRender: false,
          },
          transitionStart,
        );
      }

      tl.to({}, { duration: 0.5 }, 4.1);
    });

    return () => mm.revert();
  }, []);

  const activeFeature = ORIGINAL_FEATURES[activeIndex];

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-transparent text-[#F5F3EE] font-['DM_Sans',sans-serif]"
    >
      {/* Desktop & Tablet: Pinned editorial storytelling (N = 6 stages) */}
      <div
        ref={pinRef}
        className="hidden md:flex h-[100svh] w-full flex-col justify-between bg-transparent"
      >
        <div className="ed-container flex h-full flex-col justify-between pt-24 pb-10">
          <div className="grid flex-1 grid-cols-12 items-center gap-10 lg:gap-14 min-h-0">
            {/* LEFT — Exact original intro + all 6 numbered stages */}
            <div className="col-span-5 flex flex-col justify-center">
              <div className="mb-5 flex items-center gap-2.5 ed-label text-[#85837E]">
                <span className="size-1.5 rounded-full bg-[#E13D2C]" aria-hidden="true" />
                <span>01 · What we do</span>
              </div>

              <h2 className="max-w-md text-[2rem] lg:text-[2.6rem] xl:text-[2.95rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#F5F3EE]">
                Automate your entire social media workflow
              </h2>

              <p className="mt-3.5 max-w-md text-[13.5px] lg:text-[14.5px] leading-relaxed text-[#85837E]">
                From content creation to scheduling — Scheduler handles it all so you can focus on what matters most.
              </p>

              {/* All 6 original features in exact original order */}
              <ol className="mt-7 lg:mt-8 space-y-2 border-t border-white/[0.1] pt-5">
                {ORIGINAL_FEATURES.map((f, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li
                      key={f.num}
                      className={`flex items-baseline gap-3 text-[1.08rem] lg:text-[1.28rem] xl:text-[1.38rem] font-normal tracking-[-0.02em] leading-[1.24] transition-colors duration-200 ${
                        isActive ? "text-[#F5F3EE]" : "text-[#4D4C48]"
                      }`}
                    >
                      <span className="font-['IBM_Plex_Mono',monospace] text-[10.5px] tracking-[0.14em] shrink-0">
                        {f.num} —
                      </span>
                      <span>{f.title}</span>
                    </li>
                  );
                })}
              </ol>

              {/* Exact original description of the active feature */}
              <p className="mt-5 min-h-[3.2rem] max-w-md text-[13.5px] lg:text-[14.5px] leading-relaxed text-[#C9C6BE]">
                {activeFeature.description}
              </p>
            </div>

            {/* RIGHT — Dedicated large visual stage for each of the 6 features */}
            <div
              className="col-span-7 relative flex items-center justify-center min-h-[390px] lg:min-h-[430px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {ORIGINAL_FEATURES.map((f, idx) => (
                <div
                  key={f.num}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  style={{ zIndex: 10 + idx }}
                  className="w-full max-w-[600px] absolute inset-x-0 mx-auto will-change-transform"
                >
                  <f.Component />
                </div>
              ))}
            </div>
          </div>

          {/* Continuous scrub-linked hairline progress indicator (01 / 06) */}
          <div className="flex items-center gap-6 pt-5 max-w-md" aria-hidden="true">
            <span className="font-['IBM_Plex_Mono',monospace] text-[10px] tracking-[0.16em] text-[#85837E] tabular-nums shrink-0">
              {activeFeature.num} / 06
            </span>
            <div className="h-px flex-1 bg-white/[0.15] overflow-hidden">
              <div ref={progressBarRef} className="h-full w-full bg-[#F5F3EE]" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Natural vertical editorial sequence preserving all 6 features */}
      <div className="block md:hidden ed-container py-20 space-y-14">
        <div>
          <div className="mb-4 flex items-center gap-2 ed-label text-[#85837E]">
            <span className="size-1.5 rounded-full bg-[#E13D2C]" aria-hidden="true" />
            <span>01 · What we do</span>
          </div>
          <h2 className="text-[2rem] font-normal tracking-[-0.03em] leading-[1.08] text-[#F5F3EE]">
            Automate your entire social media workflow
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#85837E]">
            From content creation to scheduling — Scheduler handles it all so you can focus on what matters most.
          </p>
        </div>

        {ORIGINAL_FEATURES.map((f) => (
          <div key={f.num} className="space-y-4 border-t border-white/[0.1] pt-8">
            <div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.18em] text-[#E13D2C]">
                {f.num}
              </div>
              <h3 className="mt-1 text-[1.375rem] font-normal tracking-[-0.025em] text-[#F5F3EE]">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#85837E]">
                {f.description}
              </p>
            </div>
            <f.Component />
          </div>
        ))}
      </div>
    </section>
  );
}
