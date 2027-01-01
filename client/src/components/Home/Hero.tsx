import { Link } from "react-router-dom";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import FathomSocialGallery from "./FathomSocialGallery";

export default function Hero() {
  return (
    <section className="relative -mt-[72px] pt-[72px] min-h-[100svh] flex items-center justify-center overflow-hidden bg-transparent">
      {/* Continuous 3D kinetic editorial collage */}
      <FathomSocialGallery />

      {/* Fixed central editorial headline synced to morphing canvas */}
      <div className="relative z-20 px-6 text-center pointer-events-none select-none">
        <h1
          style={{ color: "var(--page-ink, var(--text-primary))" }}
          className="font-['DM_Sans',sans-serif] uppercase text-[clamp(2.9rem,7.2vw,6.2rem)] font-light tracking-[-0.03em] leading-[0.94]"
        >
          <span className="block">Your Content</span>
          <span className="block">Universe</span>
        </h1>
        <p
          style={{ color: "var(--page-muted, var(--text-secondary))" }}
          className="mt-4 text-xs sm:text-sm md:text-[15px] tracking-[0.02em]"
        >
          One workspace. Every platform. Effortless publishing.
        </p>
      </div>

      {/* Preserved bottom caption & CTAs */}
      <div className="absolute inset-x-0 bottom-8 sm:bottom-10 z-30 flex flex-col items-center gap-3.5 px-6 text-center">
        <p
          style={{ color: "var(--page-ink, var(--text-primary))" }}
          className="text-xs sm:text-[13px] tracking-[0.01em] opacity-80"
        >
          Create, schedule, and publish social content from one calm workspace.
        </p>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            style={{
              backgroundColor: "var(--page-ink, var(--inverse))",
              color: "var(--page-canvas, var(--inverse-text))",
            }}
            className="px-6 py-2.5 text-xs font-medium tracking-[0.02em] hover:opacity-85 transition-opacity inline-flex items-center gap-1.5"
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
            className="px-6 py-2.5 text-xs font-medium tracking-[0.02em] border hover:opacity-80 transition-opacity"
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
