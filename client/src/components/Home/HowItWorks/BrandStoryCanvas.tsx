import { forwardRef } from "react";
import { StepVisual } from "./StepVisuals";

const STEP_INDICES = [0, 1, 2, 3, 4, 5];

/**
 * Left-side scroll-linked visual canvas for the light editorial How It Works section.
 * Exposes predictable data-story selectors (`step-1` .. `step-6`) animated smoothly
 * by the single GSAP ScrollTrigger timeline in HowItWorks.tsx.
 */
const BrandStoryCanvas = forwardRef<HTMLDivElement>(function BrandStoryCanvas(
  _props,
  ref,
) {
  return (
    <div
      ref={ref}
      className="relative mx-auto h-[420px] sm:h-[500px] lg:h-[560px] w-full max-w-[540px] select-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      {STEP_INDICES.map((idx) => (
        <div
          key={idx}
          data-story={`step-${idx + 1}`}
          className="absolute inset-0 overflow-hidden rounded-[6px] border border-white/[0.12] bg-[#0B0B0B] will-change-transform"
          style={{
            zIndex: 10 + idx,
            opacity: idx === 0 ? 1 : 0,
          }}
        >
          <StepVisual stepIndex={idx} />
        </div>
      ))}
    </div>
  );
});

export default BrandStoryCanvas;
