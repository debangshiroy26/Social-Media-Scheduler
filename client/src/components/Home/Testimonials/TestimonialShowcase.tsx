import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Play, Star, X } from "lucide-react";
import TestimonialCard from "./TestimonialCard";
import { DECK_TESTIMONIALS, type DeckTestimonial } from "./testimonialsData";

const SPRING_CONFIG = {
  type: "spring" as const,
  stiffness: 180,
  damping: 22,
  mass: 0.8,
};

/** Responsive horizontal step unit so all 9 large square cards span richly across the viewport */
const getSpacingUnit = (containerWidth: number) => {
  if (containerWidth < 520) return Math.max(36, containerWidth * 0.088);
  if (containerWidth < 768) return Math.max(60, containerWidth * 0.094);
  if (containerWidth < 1024) return Math.max(88, containerWidth * 0.102);
  return Math.min(156, containerWidth * 0.106);
};

const getCardPose = (
  item: DeckTestimonial,
  index: number,
  activeIndex: number | null,
  unitPx: number,
) => {
  const restX = item.restXUnits * unitPx;

  if (activeIndex === null) {
    return {
      x: restX,
      y: item.restY,
      rotate: item.restRotate,
      scale: 1,
      zIndex: item.restZ,
    };
  }

  if (index === activeIndex) {
    return {
      x: restX,
      y: -22,
      rotate: 0,
      scale: 1.09,
      zIndex: 35,
    };
  }

  const diff = index - activeIndex;
  const side = diff < 0 ? -1 : 1;
  const dist = Math.abs(diff);
  const pushFactor =
    dist === 1 ? 0.78 : dist === 2 ? 0.54 : dist === 3 ? 0.36 : 0.22;
  const pushPx = side * unitPx * pushFactor;
  const tiltDelta = side * (dist === 1 ? 2.6 : 1.2);

  return {
    x: restX + pushPx,
    y: item.restY + 6,
    rotate: item.restRotate + tiltDelta,
    scale: 0.96,
    zIndex: Math.max(1, 25 - dist),
  };
};

const ModalStars = ({ rating }: { rating: number }) => {
  const fullCount = Math.floor(rating);
  const hasHalf = rating - fullCount >= 0.5;

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const isFull = i < fullCount;
        const isHalf = i === fullCount && hasHalf;
        return (
          <span key={i} className="relative inline-flex size-4">
            <Star className="size-4 text-fg/20" />
            {(isFull || isHalf) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: isFull ? "100%" : "50%" }}
              >
                <Star className="size-4 fill-[#d4a34c] text-[#d4a34c]" />
              </span>
            )}
          </span>
        );
      })}
      <span className="ml-1.5 font-mono text-xs font-medium text-fg/80 tabular-nums">
        {rating.toFixed(1)} / 5
      </span>
    </div>
  );
};

export default function TestimonialShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalItem, setModalItem] = useState<DeckTestimonial | null>(null);
  const [unitPx, setUnitPx] = useState(140);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setUnitPx(getSpacingUnit(w));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Outside tap resets active card on touch devices
  useEffect(() => {
    if (activeIndex === null) return;

    const handleOutside = (e: PointerEvent) => {
      if (deckRef.current && !deckRef.current.contains(e.target as Node)) {
        setActiveIndex(null);
      }
    };

    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [activeIndex]);

  // Escape closes review modal
  useEffect(() => {
    if (!modalItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalItem(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalItem]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={containerRef} className="mx-auto w-full max-w-[1440px]">
        {/* Seamless editorial heading on white band */}
        <h2 className="px-5 text-center font-['DM_Sans',sans-serif] text-[2rem] sm:text-5xl lg:text-[3.75rem] font-normal tracking-[-0.03em] text-[#171717] leading-[1.06]">
          <span className="block">Don&apos;t take our word</span>
          <span className="block text-[#85837E]">for it</span>
        </h2>

        {/* Mobile: clean horizontal snap-scroll strip matching Ofici mobile readability */}
        <div className="mt-8 flex md:hidden overflow-x-auto snap-x snap-mandatory gap-4 px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {DECK_TESTIMONIALS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setModalItem(item)}
              aria-label={
                item.type === "video"
                  ? `Watch demo video and read full review from ${item.name}`
                  : `Read full review and rating from ${item.name}`
              }
              className="shrink-0 snap-center cursor-pointer border-0 bg-transparent p-0 text-left focus:outline-none"
            >
              <TestimonialCard item={item} isActive={false} />
            </button>
          ))}
        </div>

        {/* Desktop & Tablet: unclipped overlapping 9-card spring deck */}
        <div
          ref={deckRef}
          onMouseLeave={() => setActiveIndex(null)}
          className="hidden md:block relative mx-auto mt-14 h-[320px] lg:h-[390px] w-full"
        >
          {DECK_TESTIMONIALS.map((item, index) => {
            const isActive = activeIndex === index;
            const pose = getCardPose(item, index, activeIndex, unitPx);

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={
                  item.type === "video"
                    ? `Watch demo video and read full review from ${item.name}`
                    : `Read full review and rating from ${item.name}`
                }
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setModalItem(item)}
                animate={{
                  x: pose.x,
                  y: pose.y,
                  rotate: pose.rotate,
                  scale: pose.scale,
                }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : SPRING_CONFIG
                }
                style={{
                  zIndex: pose.zIndex,
                  left: "50%",
                  top: "50%",
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-[20px] will-change-transform"
              >
                <TestimonialCard item={item} isActive={isActive} />
              </motion.button>
            );
          })}
        </div>

        <p className="mt-4 text-center text-[11px] tracking-wide text-[#85837E]">
          Click any card to read the full review and rating
        </p>
      </div>

      {/* Unified Accessible Full Review & Rating Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {modalItem && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Full review from ${modalItem.name}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalItem(null)}
                className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-surface text-fg shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setModalItem(null)}
                    aria-label="Close review modal"
                    className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
                  >
                    <X className="size-4" />
                  </button>

                  {/* Top visual strip: demo video stage for video reviews, or matching color swatch bar for text reviews */}
                  {modalItem.type === "video" ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#151412]">
                      <img
                        src={modalItem.videoPoster}
                        alt={modalItem.name}
                        className="h-full w-full object-cover object-top opacity-78"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/28 to-black/20" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <span className="flex size-14 items-center justify-center rounded-full bg-white text-[#171512] shadow-xl">
                          <Play className="size-5 translate-x-[1.5px] fill-[#171512]" />
                        </span>
                        <span className="mt-3 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[11px] font-medium backdrop-blur-sm">
                          Demo Video Placeholder · {modalItem.videoDuration}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{ backgroundColor: modalItem.bg }}
                      className="h-3 w-full"
                      aria-hidden="true"
                    />
                  )}

                  {/* Full review content */}
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <ModalStars rating={modalItem.rating} />
                      <span className="text-[11px] text-muted">
                        {modalItem.date}
                      </span>
                    </div>

                    <p className="mt-4 text-[18px] sm:text-[20px] font-normal tracking-[-0.015em] leading-[1.45] text-fg">
                      “{modalItem.fullReview}”
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {modalItem.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="rounded-full border border-line bg-surface-highlight px-2.5 py-0.5 text-[10.5px] font-medium text-muted"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                      <div>
                        <div className="text-sm font-semibold text-fg">
                          {modalItem.name}
                        </div>
                        <div className="text-xs text-muted">
                          {modalItem.role}
                        </div>
                      </div>
                      <span className="rounded-full border border-line px-2.5 py-0.5 text-[10px] text-muted">
                        Demo review
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </MotionConfig>
  );
}
