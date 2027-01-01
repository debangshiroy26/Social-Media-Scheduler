import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import FathomSocialGallery from "./FathomSocialGallery";

const ROTATING_WORDS = [
  "Effortless",
  "Organised",
  "Consistent",
  "Smarter",
  "Seamless",
];

const ROTATE_INTERVAL_MS = 2600;

/**
 * Rotating display word reproducing Ofici Studio's staggered letter-wave motion:
 * each character lifts in with subtle tilt (translateY 55% rotate 6deg -> -12% -3deg -> 0)
 * on cubic-bezier(.3, .7, .3, 1), duration 520ms, 28ms stagger per glyph.
 */
function OficiRotatingWord() {
  const [index, setIndex] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const hasMounted = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useLayoutEffect(() => {
    const el = wordRef.current;
    if (!el) return;
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (reducedMotion) return;

    const letters = el.querySelectorAll<HTMLSpanElement>("[data-char]");
    letters.forEach((charEl, i) => {
      charEl.animate(
        [
          { transform: "translateY(55%) rotate(6deg)", opacity: 0 },
          { transform: "translateY(-12%) rotate(-3deg)", opacity: 1, offset: 0.6 },
          { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        ],
        {
          duration: 520,
          delay: 28 * i,
          easing: "cubic-bezier(0.3, 0.7, 0.3, 1)",
          fill: "backwards",
        },
      );
    });
  }, [index, reducedMotion]);

  const activeWord = ROTATING_WORDS[index];

  return (
    <span className="inline-grid align-baseline text-[#E13D2C]">
      {/* Invisible widest-word sizer prevents horizontal or vertical layout shifts */}
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 whitespace-nowrap select-none"
      >
        Consistent
      </span>

      <span
        ref={wordRef}
        aria-live="off"
        className="col-start-1 row-start-1 inline-flex justify-center whitespace-nowrap"
      >
        {reducedMotion
          ? activeWord
          : activeWord.split("").map((char, charIdx) => (
              <span
                key={`${index}-${charIdx}`}
                data-char=""
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative -mt-[64px] sm:-mt-[72px] pt-[64px] sm:pt-[72px] min-h-[100svh] flex items-center justify-center overflow-hidden bg-transparent">
      {/* Continuous 3D kinetic editorial collage */}
      <FathomSocialGallery />

      {/* Fixed central editorial headline synced to morphing canvas */}
      <div className="relative z-20 mx-auto max-w-5xl px-5 sm:px-8 text-center pointer-events-none select-none">
        {/* Soft feathered canvas scrim behind headline for crisp legibility over moving tiles */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-10 -inset-y-8 -z-10 rounded-full blur-2xl opacity-75"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--page-canvas, var(--background)) 32%, transparent 74%)",
          }}
        />

        <h1
          style={{ color: "var(--page-ink, var(--text-primary))" }}
          className="font-['DM_Sans',sans-serif] text-[clamp(2.35rem,6.4vw,5.4rem)] font-semibold tracking-[-0.035em] leading-[1.02]"
        >
          <span className="block">Your Social Media,</span>
          <span className="mt-1 sm:mt-1.5 flex flex-wrap items-baseline justify-center gap-x-[0.26em]">
            <span>Made</span>
            <OficiRotatingWord />
          </span>
        </h1>

        <p
          style={{ color: "var(--page-muted, var(--text-secondary))" }}
          className="mx-auto mt-4 sm:mt-5 max-w-lg text-xs sm:text-sm md:text-[15.5px] font-normal tracking-[0.01em] leading-relaxed"
        >
          One workspace. Every platform. Effortless publishing.
        </p>
      </div>

      {/* Preserved bottom caption & CTAs */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-10 z-30 flex flex-col items-center gap-3 sm:gap-3.5 px-5 sm:px-6 text-center">
        <p
          style={{ color: "var(--page-ink, var(--text-primary))" }}
          className="max-w-xs sm:max-w-none text-xs sm:text-[13px] tracking-[0.01em] opacity-80"
        >
          Create, schedule, and publish social content from one calm workspace.
        </p>
        <div className="flex w-full max-w-xs sm:max-w-none sm:w-auto flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          <Link
            to="/login"
            style={{
              backgroundColor: "var(--page-ink, var(--inverse))",
              color: "var(--page-canvas, var(--inverse-text))",
            }}
            className="px-6 py-2.5 text-xs font-medium tracking-[0.02em] hover:opacity-85 transition-opacity inline-flex items-center justify-center gap-1.5"
          >
            Get Started <ArrowRightIcon className="size-3.5" />
          </Link>
          <a
            href="#features"
            style={{
              color: "var(--page-ink, var(--text-primary))",
              borderColor: "var(--page-rule, var(--border))",
              backgroundColor: "var(--page-canvas, var(--background))",
            }}
            className="px-6 py-2.5 text-xs font-medium tracking-[0.02em] border hover:opacity-80 transition-opacity inline-flex items-center justify-center"
          >
            Explore Features
          </a>
        </div>
        <a
          href="#features"
          aria-label="Scroll to features"
          style={{ color: "var(--page-muted, var(--text-secondary))" }}
          className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] hover:opacity-70 transition-opacity"
        >
          <ArrowDownIcon className="size-3" />
        </a>
      </div>
    </section>
  );
}
