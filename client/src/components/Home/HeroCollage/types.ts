export type TilePlatform = "instagram" | "linkedin" | "x" | "facebook" | "youtube";

export type TileContentKind =
  | "ig-post"
  | "ig-story-strip"
  | "fb-post"
  | "fb-compact"
  | "li-post"
  | "li-photo"
  | "x-post"
  | "x-strip"
  | "yt-post"
  | "promo-pop"
  | "mini-stamp";

export interface ReferenceTileSpec {
  id: string;
  kind: TileContentKind;
  platform?: TilePlatform;
  /** Exact desktop print dimensions (px) */
  width: number;
  height: number;
  /** Starting position as % of viewport width/height (exact match to reference at t = 0) */
  initialX: number;
  initialY: number;
  /** Continuous steady velocity in px/sec (positive/negative mixes up, down, left, right, diagonal) */
  vx: number;
  vy: number;
  /** Soft stacking order (always strictly below the fixed headline at z-20) */
  zIndex: number;
  /** Visual artwork & realistic post content */
  image?: string;
  imagePosition?: string;
  author?: string;
  handle?: string;
  time?: string;
  label?: string;
  text?: string;
  sublabel?: string;
  duration?: string;
  likes?: string;
  comments?: string;
  reposts?: string;
  /** Responsive visibility to preserve generous negative space on small screens */
  visibilityClass: string;
}
