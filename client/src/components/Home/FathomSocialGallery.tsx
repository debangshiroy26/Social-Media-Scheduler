import { memo, useEffect, useRef } from "react";
import {
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import ReferenceTile from "./HeroCollage/ReferenceTile";
import { REFERENCE_TILES } from "./HeroCollage/referenceTilesData";
import type { ReferenceTileSpec } from "./HeroCollage/types";

const WRAP_MARGIN = 64;

const wrap = (value: number, min: number, span: number) =>
  ((((value - min) % span) + span) % span) + min;

interface StageBounds {
  w: number;
  h: number;
}

interface TravellingTileProps {
  tile: ReferenceTileSpec;
  index: number;
  boundsRef: React.RefObject<StageBounds>;
  clockRef: React.RefObject<number>;
  shouldReduceMotion: boolean;
}

const TravellingTile = memo(function TravellingTile({
  tile,
  index,
  boundsRef,
  clockRef,
  shouldReduceMotion,
}: TravellingTileProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Sync pixel coordinates from normalized reference coordinates at t = 0 or resize
  useEffect(() => {
    const sync = () => {
      const { w, h } = boundsRef.current;
      const t = shouldReduceMotion ? 0 : clockRef.current;

      const minX = -tile.width - WRAP_MARGIN;
      const spanX = w + tile.width + WRAP_MARGIN * 2;
      const minY = -tile.height - WRAP_MARGIN;
      const spanY = h + tile.height + WRAP_MARGIN * 2;

      const startX = (tile.initialX / 100) * w;
      const startY = (tile.initialY / 100) * h;

      x.set(wrap(startX + tile.vx * t, minX, spanX));
      y.set(wrap(startY + tile.vy * t, minY, spanY));
    };

    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [boundsRef, clockRef, shouldReduceMotion, tile, x, y]);

  // Continuous, calm, upright linear travel across the editorial canvas
  useAnimationFrame(() => {
    if (shouldReduceMotion || document.hidden) return;
    const { w, h } = boundsRef.current;
    const t = clockRef.current;

    const minX = -tile.width - WRAP_MARGIN;
    const spanX = w + tile.width + WRAP_MARGIN * 2;
    const minY = -tile.height - WRAP_MARGIN;
    const spanY = h + tile.height + WRAP_MARGIN * 2;

    const startX = (tile.initialX / 100) * w;
    const startY = (tile.initialY / 100) * h;

    x.set(wrap(startX + tile.vx * t, minX, spanX));
    y.set(wrap(startY + tile.vy * t, minY, spanY));
  });

  return (
    <motion.div
      style={{ x, y, zIndex: tile.zIndex, top: 0, left: 0 }}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.9,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.035, 0.55),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`absolute will-change-transform ${tile.visibilityClass}`}
    >
      <div className="origin-top-left scale-[0.64] sm:scale-[0.82] lg:scale-100">
        <ReferenceTile tile={tile} />
      </div>
    </motion.div>
  );
});

export default function FathomSocialGallery() {
  const stageRef = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<StageBounds>({
    w: typeof window !== "undefined" ? window.innerWidth : 1440,
    h: typeof window !== "undefined" ? window.innerHeight : 900,
  });
  const clockRef = useRef(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        boundsRef.current = { w: rect.width, h: rect.height };
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_time, delta) => {
    if (shouldReduceMotion || document.hidden) return;
    clockRef.current += Math.min(delta, 50) / 1000;
  });

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={stageRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {REFERENCE_TILES.map((tile, index) => (
          <TravellingTile
            key={tile.id}
            tile={tile}
            index={index}
            boundsRef={boundsRef}
            clockRef={clockRef}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </MotionConfig>
  );
}
