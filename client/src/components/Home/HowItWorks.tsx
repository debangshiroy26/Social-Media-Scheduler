import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandStoryCanvas from "./HowItWorks/BrandStoryCanvas";
import { StepVisual } from "./HowItWorks/StepVisuals";

gsap.registerPlugin(ScrollTrigger);

const STORY_STEPS = [
  {
    num: "01",
    title: "Connect Your Platforms",
    body: "Select the social media platforms where you want to publish your content. Manage your connected accounts from one place.",
  },
  {
    num: "02",
    title: "Create Your Post",
    body: "Write and compose your social media content directly in the scheduler.",
  },
  {
    num: "03",
    title: "Add Your Media",
    body: "Upload an image or video to make your post more engaging. Include media when required by the selected platform.",
  },
  {
    num: "04",
    title: "Choose Your Schedule",
    body: "Select the date and time when you want your content to go live.",
  },
  {
    num: "05",
    title: "Schedule Your Content",
    body: "Schedule your post and keep your publishing workflow organised.",
  },
  {
    num: "06",
    title: "Track Your Posts",
    body: "Keep track of your upcoming and published posts directly from your scheduler.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const stepTitleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const stepBodyRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const pinEl = pinRef.current;
    const canvas = canvasRef.current;
    if (!pinEl || !canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const q = gsap.utils.selector(canvas);
      const stepVisuals = STORY_STEPS.map((_, i) =>
        q(`[data-story="step-${i + 1}"]`),
      );

      const titles = stepTitleRefs.current.filter(Boolean) as HTMLHeadingElement[];
      const bodies = stepBodyRefs.current.filter(Boolean) as HTMLParagraphElement[];

      // Initial deterministic state matching Ofici Studio's per-card 3D perspective drum
      // (perspective(1100px) translate3d(0, y, z) rotateX(±42deg), opacity 0.4 -> 1 -> 0)
      stepVisuals.forEach((visual, i) =>
        gsap.set(visual, {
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

      titles.forEach((el, i) =>
        gsap.set(el, { color: i === 0 ? "#171717" : "#CFCBC4" }),
      );
      bodies.forEach((el, i) =>
        gsap.set(el, { color: i === 0 ? "#52504C" : "#DCD9D2" }),
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: "+=460%",
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Subtle Ofici "How we do it" opening editorial settle on Step 01
      tl.fromTo(
        stepVisuals[0],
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

      // Exact overlapping Ofici 3D perspective transitions across all 6 steps
      // Both outgoing & incoming cards animate in lockstep so they always overlap smoothly
      const stepStarts = [0, 0.82, 1.64, 2.46, 3.28, 4.1];
      for (let i = 1; i < titles.length; i += 1) {
        const at = stepStarts[i] ?? i * 0.82;
        const transitionStart = at - 0.16;

        tl.to(
          stepVisuals[i - 1],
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
        )
          .fromTo(
            stepVisuals[i],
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
          )
          .to(
            titles[i - 1],
            { color: "#85837E", duration: 0.36, ease: "power2.inOut" },
            transitionStart,
          )
          .to(
            bodies[i - 1],
            { color: "#A2A09B", duration: 0.36, ease: "power2.inOut" },
            transitionStart,
          )
          .to(
            titles[i],
            { color: "#171717", duration: 0.42, ease: "power2.out" },
            transitionStart + 0.14,
          )
          .to(
            bodies[i],
            { color: "#52504C", duration: 0.42, ease: "power2.out" },
            transitionStart + 0.14,
          );
      }

      // Hold final step cleanly before unpinning
      tl.to({}, { duration: 0.5 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative bg-transparent text-[#171717] font-['DM_Sans',sans-serif]"
    >
      {/* Desktop & Tablet: Pinned asymmetrical light editorial story */}
      <div
        ref={pinRef}
        className="hidden md:flex h-[100svh] w-full items-center bg-transparent"
      >
        <div className="ed-container grid grid-cols-12 items-center gap-10 lg:gap-14">
          {/* LEFT — Transforming brand guide -> social campaign collage */}
          <div className="col-span-6">
            <BrandStoryCanvas ref={canvasRef} />
          </div>

          {/* RIGHT — Synchronized GSAP-scrubbed progressive typography */}
          <div className="col-span-6 flex flex-col justify-center">
            <div className="mb-3 flex items-center gap-2.5 ed-label text-[#85837E]">
              <span className="size-1.5 rounded-full bg-[#E13D2C]" aria-hidden="true" />
              <span>Simple setup</span>
            </div>

            <h2 className="mb-2 max-w-md text-[1.85rem] lg:text-[2.25rem] xl:text-[2.5rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#171717]">
              Up and running in minutes
            </h2>
            <p className="mb-5 max-w-md text-[13.5px] leading-relaxed text-[#85837E]">
              No complicated onboarding, no steep learning curve. Just connect, create, and grow.
            </p>

            <div className="space-y-3 lg:space-y-3.5">
              {STORY_STEPS.map((step, idx) => (
                <div key={step.num}>
                  <h3
                    ref={(el) => {
                      stepTitleRefs.current[idx] = el;
                    }}
                    className="flex items-baseline gap-3 text-[1.15rem] lg:text-[1.4rem] xl:text-[1.55rem] font-normal tracking-[-0.03em] leading-[1.15] text-[#171717]"
                  >
                    <span className="font-['IBM_Plex_Mono',monospace] text-[10.5px] tracking-[0.14em] shrink-0">
                      {step.num} —
                    </span>
                    <span>{step.title}</span>
                  </h3>
                  <p
                    ref={(el) => {
                      stepBodyRefs.current[idx] = el;
                    }}
                    className="mt-1 pl-9 lg:pl-10 max-w-md text-[12.5px] lg:text-[13.5px] leading-snug text-[#52504C]"
                  >
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Natural vertical editorial story */}
      <div className="block md:hidden ed-container py-20 space-y-10">
        <div>
          <div className="mb-4 flex items-center gap-2 ed-label text-[#85837E]">
            <span className="size-1.5 rounded-full bg-[#E13D2C]" aria-hidden="true" />
            <span>Simple setup</span>
          </div>
          <h2 className="text-[2rem] font-normal tracking-[-0.03em] leading-[1.08] text-[#171717]">
            Up and running in minutes
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#85837E]">
            No complicated onboarding, no steep learning curve. Just connect, create, and grow.
          </p>
        </div>

        <div className="space-y-8">
          {STORY_STEPS.map((step, idx) => (
            <div key={step.num} className="border-t border-[#D8D6CF] pt-5 space-y-3">
              <div className="overflow-hidden rounded-[6px] border border-white/[0.12] bg-[#0B0B0B]">
                <StepVisual stepIndex={idx} />
              </div>
              <div>
                <div className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.16em] text-[#E13D2C]">
                  {step.num}
                </div>
                <h3 className="mt-1 text-[1.375rem] font-normal tracking-[-0.025em] text-[#171717]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#85837E]">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
