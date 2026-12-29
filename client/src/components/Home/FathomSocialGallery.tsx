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

interface StageBounds {
  w: number;
  h: number;
}

/**
 * Cinema speed-ramp curve (fast -> slow -> fast):
 * derivative = 1 + 0.78 * cos(2πp)
 * - p = 0.0 (far background): 1.78x fast rush in
 * - p = 0.5 (mid-frame):      0.22x slow dramatic linger
 * - p = 1.0 (near camera):    1.78x fast rush out
 * Matches value & slope at p=0 and p=1 for a seamless loop.
 */
const speedRamp = (linearP: number): number =>
  linearP + (0.78 / (2 * Math.PI)) * Math.sin(2 * Math.PI * linearP);

/** Smoothly maps a depth progress value p in [0, 1) to opacity */
const depthOpacity = (p: number): number => {
  // Emerge softly from deep background
  if (p < 0.18) {
    const t = p / 0.18;
    return t * t * (3 - 2 * t);
  }
  // Vanish smoothly as it rushes past the camera
  if (p > 0.72) {
    const t = (1 - p) / 0.28;
    return t * t * (3 - 2 * t);
  }
  return 1;
};

/**
 * Deterministic radial ray direction computed from the tile's original spread
 * coordinate so posts burst straight out toward the viewer in 3D space without
 * wandering or hovering randomly sideways.
 */
const getRayVector = (tile: ReferenceTileSpec) => {
  let rx = (tile.initialX - 46) / 48; // normalized ~[-1, +1]
  let ry = (tile.initialY - 42) / 44; // normalized ~[-1, +1]
  const dist = Math.hypot(rx, ry);
  // Ensure tiles near dead-center still expand slightly along an outward angle
  if (dist < 0.35) {
    const factor = 0.35 / (dist || 1);
    rx *= factor;
    ry *= factor;
    if (dist === 0) {
      rx = 0.35;
      ry = -0.25;
    }
  }
  return { rx, ry };
};

interface PopOutTileProps {
  tile: ReferenceTileSpec;
  index: number;
  total: number;
  boundsRef: React.RefObject<StageBounds>;
  clockRef: React.RefObject<number>;
  shouldReduceMotion: boolean;
}

const PopOutTile = memo(function PopOutTile({
  tile,
  index,
  total,
  boundsRef,
  clockRef,
  shouldReduceMotion,
}: PopOutTileProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(0.3);
  const opacity = useMotionValue(0);
  const zIndex = useMotionValue(1);

  // Evenly stagger initial depth phases so the 3D field stays balanced at every moment
  const phaseOffset = index / total;
  // Serene, cinema-paced forward travel (gentle speed variation per element)
  const speed = 0.072 + (index % 3) * 0.008;
  const { rx, ry } = getRayVector(tile);

  const applyFrameRef = useRef<(t: number) => void>(() => {});

  useEffect(() => {
    applyFrameRef.current = (t: number) => {
      const { w, h } = boundsRef.current;
      const linearP = (((phaseOffset + t * speed) % 1) + 1) % 1;
      const p = speedRamp(linearP);

      // Exponential perspective scale & outward ray expansion (deep background -> past camera)
      const depthScale = 0.22 * Math.pow(8.2, p);
      const radialProgress = 0.26 + Math.pow(p, 1.35) * 0.98;
      const screenX = rx * w * 0.48 * radialProgress;
      const screenY = ry * h * 0.46 * radialProgress;

      x.set(screenX - tile.width / 2);
      y.set(screenY - tile.height / 2);
      scale.set(depthScale);
      opacity.set(depthOpacity(p));
      // Closer tiles naturally layer in front of deeper ones (always strictly below fixed title at z-20)
      zIndex.set(Math.min(18, Math.max(1, Math.round(p * 18))));
    };
  });

  useEffect(() => {
    applyFrameRef.current(shouldReduceMotion ? 0 : clockRef.current);
    const onResize = () => applyFrameRef.current(shouldReduceMotion ? 0 : clockRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [clockRef, shouldReduceMotion]);

  useAnimationFrame(() => {
    if (shouldReduceMotion || document.hidden) return;
    applyFrameRef.current(clockRef.current);
  });

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        opacity,
        zIndex,
        top: "50%",
        left: "50%",
        transformOrigin: "center center",
      }}
      className={`absolute will-change-transform ${tile.visibilityClass}`}
    >
      <div className="origin-center scale-[0.68] sm:scale-[0.84] lg:scale-100">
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
        style={{ perspective: "1000px" }}
      >
        {REFERENCE_TILES.map((tile, index) => (
          <PopOutTile
            key={tile.id}
            tile={tile}
            index={index}
            total={REFERENCE_TILES.length}
            boundsRef={boundsRef}
            clockRef={clockRef}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </MotionConfig>
  );
}
