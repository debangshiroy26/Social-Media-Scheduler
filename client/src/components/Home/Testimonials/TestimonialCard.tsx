import { memo } from "react";
import { Play } from "lucide-react";
import type { DeckTestimonial } from "./testimonialsData";

interface TestimonialCardProps {
  item: DeckTestimonial;
  isActive: boolean;
}

/**
 * Larger square editorial testimonial card (268x268 desktop).
 * Renders either a flat matte paper quote card or a demo video card.
 */
const TestimonialCard = memo(function TestimonialCard({
  item,
  isActive,
}: TestimonialCardProps) {
  const shadowClass = isActive
    ? "shadow-[0_34px_72px_-14px_rgba(0,0,0,0.8)] dark:shadow-[0_34px_76px_-12px_rgba(0,0,0,0.96)]"
    : "shadow-[0_16px_36px_-12px_rgba(0,0,0,0.36)] dark:shadow-[0_20px_44px_-12px_rgba(0,0,0,0.84)]";

  if (item.type === "video") {
    return (
      <article
        style={{ backgroundColor: item.bg }}
        className={`relative aspect-square w-[172px] sm:w-[216px] lg:w-[268px] overflow-hidden rounded-[20px] border border-white/[0.15] text-white select-none transition-shadow duration-300 ${shadowClass}`}
      >
        <img
          src={item.videoPoster}
          alt={item.name}
          draggable={false}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ${
            isActive ? "scale-105" : "scale-100"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-black/18" />

        {/* Demo badge */}
        <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[9px] sm:text-[10px] font-medium tracking-wide text-white/92 backdrop-blur-sm">
          Demo · {item.videoDuration}
        </span>

        {/* Central play trigger */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`flex size-12 sm:size-14 items-center justify-center rounded-full bg-white/95 text-[#171512] shadow-xl transition-transform duration-300 ${
              isActive ? "scale-110" : "scale-100"
            }`}
          >
            <Play className="size-4.5 sm:size-5 translate-x-[1.5px] fill-[#171512]" />
          </span>
        </div>

        {/* Author details */}
        <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 lg:p-5">
          <div className="text-[11.5px] sm:text-[13px] lg:text-[14.5px] font-semibold leading-tight">
            {item.name}
          </div>
          <div className="mt-0.5 truncate text-[9px] sm:text-[10px] lg:text-[11.5px] text-white/80">
            {item.role}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      style={{ backgroundColor: item.bg }}
      className={`flex aspect-square w-[172px] sm:w-[216px] lg:w-[268px] flex-col justify-between rounded-[20px] border border-black/[0.08] p-4 sm:p-5 lg:p-7 text-[#171512] select-none transition-shadow duration-300 ${shadowClass}`}
    >
      <p className="text-[10.5px] sm:text-[12.5px] lg:text-[14.5px] leading-[1.44] sm:leading-[1.5] tracking-[-0.01em] text-[#1b1916]">
        “{item.quote}”
      </p>

      <div className="pt-3 border-t border-black/[0.09] flex items-end justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[10.5px] sm:text-[12.5px] lg:text-[13.5px] font-semibold tracking-[-0.01em] text-[#141210] leading-tight">
            {item.name}
          </div>
          <div className="mt-0.5 truncate text-[8.5px] sm:text-[10px] lg:text-[11px] leading-snug text-[#2e2a25]/74">
            {item.role}
          </div>
        </div>
        <span
          className={`hidden sm:inline shrink-0 text-[9px] font-medium tracking-wide text-[#141210]/65 transition-opacity duration-200 ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
        >
          Read →
        </span>
      </div>
    </article>
  );
});

export default TestimonialCard;
