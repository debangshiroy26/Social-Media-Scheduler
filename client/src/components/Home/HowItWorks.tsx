import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  AIComposerGuideMockup,
  ConnectAccountsGuideMockup,
  DashboardGuideMockup,
  SchedulerGuideMockup,
  SignInGuideMockup,
} from "./HowItWorks/PanelMockups";

interface WalkthroughStep {
  number: string;
  routeHint: string;
  label: string;
  headline: string;
  stepsList: string[];
  panelBg: string;
  accentText: string;
  borderTint: string;
  mockup: ReactNode;
}

const STEPS: WalkthroughStep[] = [
  {
    number: "01",
    routeHint: "/login → /dashboard",
    label: "Step 01 · Sign In",
    headline: "Open your unified workspace.",
    stepsList: [
      "Click Get Started in the navbar to sign in or create a free account.",
      "Use the left sidebar to switch between Dashboard, Accounts, Scheduler, and AI Composer.",
      "No credit card or complex onboarding required.",
    ],
    panelBg: "bg-[#181a1f]",
    accentText: "text-[#c8a97e]",
    borderTint: "border-[#c8a97e]/20",
    mockup: <SignInGuideMockup />,
  },
  {
    number: "02",
    routeHint: "Menu → Accounts",
    label: "Step 02 · Connect Accounts",
    headline: "Link every social profile once.",
    stepsList: [
      "Open Accounts from the sidebar and click Connect Account.",
      "Select Instagram, LinkedIn, Facebook, or X / Twitter.",
      "Authorize safely — each profile shows a live Connected badge.",
    ],
    panelBg: "bg-[#211a14]",
    accentText: "text-[#d4b483]",
    borderTint: "border-[#d4b483]/20",
    mockup: <ConnectAccountsGuideMockup />,
  },
  {
    number: "03",
    routeHint: "Menu → AI Composer",
    label: "Step 03 · Create Content",
    headline: "Turn a prompt into a ready post.",
    stepsList: [
      "Open AI Composer and describe the post you want to share.",
      "Pick a tone to generate an on-brand caption, hashtags, and visual.",
      "Review the preview, edit freely, and send it straight to Scheduler.",
    ],
    panelBg: "bg-[#14201c]",
    accentText: "text-[#8fd1ae]",
    borderTint: "border-[#5ca37d]/25",
    mockup: <AIComposerGuideMockup />,
  },
  {
    number: "04",
    routeHint: "Menu → Scheduler",
    label: "Step 04 · Schedule & Publish",
    headline: "Pick your time. Choose your feeds.",
    stepsList: [
      "In Scheduler, check every connected platform you want to post to.",
      "Paste or polish your caption and attach your photo or media file.",
      "Set a date and time to schedule — or publish immediately in one click.",
    ],
    panelBg: "bg-[#141b25]",
    accentText: "text-[#a4c2e6]",
    borderTint: "border-[#a4c2e6]/22",
    mockup: <SchedulerGuideMockup />,
  },
  {
    number: "05",
    routeHint: "Menu → Dashboard",
    label: "Step 05 · Track Activity",
    headline: "Watch everything go live smoothly.",
    stepsList: [
      "Check Dashboard anytime to see connected accounts and queued posts.",
      "Review your live activity log confirming every published post.",
      "Repeat weekly to stay consistent across every audience without stress.",
    ],
    panelBg: "bg-[#221618]",
    accentText: "text-[#deb1b6]",
    borderTint: "border-[#deb1b6]/22",
    mockup: <DashboardGuideMockup />,
  },
];

interface ShowcasePanelProps {
  step: WalkthroughStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const DesktopPanel = ({ step, index, total, progress }: ShowcasePanelProps) => {
  const center = index / Math.max(1, total - 1);
  const spread = 1 / Math.max(1, total - 1);

  const scale = useTransform(
    progress,
    [center - spread, center, center + spread],
    [0.94, 1, 0.94],
  );
  const opacity = useTransform(
    progress,
    [center - spread, center, center + spread],
    [0.52, 1, 0.52],
  );

  return (
    <motion.article
      style={{ scale, opacity }}
      className={`w-[86vw] max-w-[1140px] shrink-0 overflow-hidden rounded-[28px] border ${step.borderTint} ${step.panelBg} p-7 lg:p-11 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.8)]`}
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Step-by-step usage guide */}
        <div className="lg:col-span-5 text-left">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em]">
            <span className={`font-mono ${step.accentText}`}>{step.number}</span>
            <span className="h-px w-7 bg-white/20" />
            <span className="text-[#c7bfb2]">{step.routeHint}</span>
          </div>
          <h3 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-normal tracking-[-0.01em] text-[#f2eee6] leading-[1.04]">
            {step.headline}
          </h3>
          <ol className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#b2aa9d]">
            {step.stepsList.map((line, i) => (
              <li key={line} className="flex items-start gap-2.5">
                <span className={`mt-0.5 font-mono text-[11px] shrink-0 ${step.accentText}`}>
                  0{i + 1}.
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Real app page guide mockup */}
        <div className="lg:col-span-7">{step.mockup}</div>
      </div>
    </motion.article>
  );
};

const StaticPanel = ({ step }: { step: WalkthroughStep }) => (
  <article
    className={`w-full overflow-hidden rounded-3xl border ${step.borderTint} ${step.panelBg} p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]`}
  >
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5 text-left">
        <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em]">
          <span className={`font-mono ${step.accentText}`}>{step.number}</span>
          <span className="h-px w-7 bg-white/20" />
          <span className="text-[#c7bfb2]">{step.routeHint}</span>
        </div>
        <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-normal tracking-[-0.01em] text-[#f2eee6] leading-[1.06]">
          {step.headline}
        </h3>
        <ol className="mt-4 space-y-2 text-sm leading-relaxed text-[#b2aa9d]">
          {step.stepsList.map((line, i) => (
            <li key={line} className="flex items-start gap-2.5">
              <span className={`mt-0.5 font-mono text-[11px] shrink-0 ${step.accentText}`}>
                0{i + 1}.
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="lg:col-span-7">{step.mockup}</div>
    </div>
  </article>
);

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(distance);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [shouldReduceMotion]);

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const idx = Math.min(
      STEPS.length - 1,
      Math.max(0, Math.round(v * (STEPS.length - 1))),
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section
      id="how-it-works"
      className="relative border-t border-line bg-[#0d0c0b] text-[#f2eee6]"
    >
      {/* Desktop & tablet: Scroll-driven pinned horizontal guide */}
      {!shouldReduceMotion && (
        <div ref={sectionRef} className="relative hidden md:block h-[460vh]">
          <div
            ref={viewportRef}
            className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden"
          >
            {/* Visually anchored section header */}
            <div className="mx-auto w-full max-w-[1140px] px-8 pb-7 lg:pb-9 flex items-end justify-between gap-6">
              <div>
                <h2 className="font-serif text-4xl lg:text-6xl font-normal uppercase tracking-[0.04em] text-[#f2eee6] leading-none">
                  How To Use It
                </h2>
                <p className="mt-2.5 text-sm lg:text-[15px] text-[#9c9487]">
                  Scroll through the five steps to go from sign-in to automated publishing.
                </p>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-2">
                <span className="font-mono text-xs tracking-[0.2em] text-[#c8a97e] tabular-nums">
                  {STEPS[activeIndex]?.number} / 05
                </span>
                <div className="h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                    className="h-full w-full bg-[#c8a97e]"
                  />
                </div>
              </div>
            </div>

            {/* Horizontal scroll-linked walkthrough track */}
            <motion.div
              ref={trackRef}
              style={{
                x,
                paddingLeft: "max(2rem, calc((100vw - min(86vw, 1140px)) / 2))",
                paddingRight: "max(2rem, calc((100vw - min(86vw, 1140px)) / 2))",
              }}
              className="flex w-max items-center gap-8 lg:gap-12 will-change-transform"
            >
              {STEPS.map((step, index) => (
                <DesktopPanel
                  key={step.number}
                  step={step}
                  index={index}
                  total={STEPS.length}
                  progress={smoothProgress}
                />
              ))}
            </motion.div>
          </div>
        </div>
      )}

      {/* Mobile (and reduced-motion users): clean spacious vertical guide */}
      <div
        className={`px-5 py-20 sm:px-8 ${shouldReduceMotion ? "block" : "block md:hidden"}`}
      >
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-normal uppercase tracking-[0.04em] text-[#f2eee6] leading-none">
            How To Use It
          </h2>
          <p className="mt-3 text-sm text-[#9c9487]">
            Five quick steps from sign-in to automated publishing.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-6">
          {STEPS.map((step) => (
            <StaticPanel key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
