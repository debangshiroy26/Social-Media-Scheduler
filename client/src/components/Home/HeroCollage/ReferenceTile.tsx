import { memo } from "react";
import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import { Heart, MessageCircle, Play, Repeat2, ThumbsUp } from "lucide-react";
import type { ReferenceTileSpec, TilePlatform } from "./types";

const LinkedInIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const YouTubeIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const PlatformGlyph = ({
  platform,
  className = "size-2.5",
}: {
  platform?: TilePlatform;
  className?: string;
}) => {
  switch (platform) {
    case "instagram":
      return <SiInstagram className={`${className} text-rose-500`} />;
    case "facebook":
      return <SiFacebook className={`${className} text-blue-600 dark:text-blue-400`} />;
    case "linkedin":
      return <LinkedInIcon className={`${className} text-sky-600 dark:text-sky-400`} />;
    case "youtube":
      return <YouTubeIcon className={`${className} text-red-500`} />;
    case "x":
    default:
      return <SiX className={className} />;
  }
};

interface ReferenceTileProps {
  tile: ReferenceTileSpec;
}

/**
 * Compact, realistic multi-platform social media post content inside the exact
 * upright rectangular dimensions and shadows of the reference animation.
 */
const ReferenceTile = memo(function ReferenceTile({ tile }: ReferenceTileProps) {
  const frameStyle = {
    width: `${tile.width}px`,
    height: `${tile.height}px`,
  };

  const shadowClass =
    "ring-1 ring-black/[0.12] dark:ring-white/[0.18] shadow-[0_24px_55px_-12px_rgba(0,0,0,0.34),0_8px_20px_-6px_rgba(0,0,0,0.18),0_0_24px_-6px_rgba(147,51,234,0.14)] dark:shadow-[0_28px_68px_-10px_rgba(0,0,0,0.96),0_0_34px_-4px_rgba(168,85,247,0.3),0_0_12px_-2px_rgba(255,255,255,0.08)]";

  const cardSurface =
    "bg-white dark:bg-[#17171c] text-[#141413] dark:text-[#f5f4f0]";

  switch (tile.kind) {
    /* Instagram photo post (header + real photo + caption/likes) */
    case "ig-post": {
      const compact = tile.width < 130;
      return (
        <div
          style={frameStyle}
          className={`flex flex-col overflow-hidden rounded-none select-none ${cardSurface} ${shadowClass}`}
        >
          <div className="flex items-center justify-between gap-1 px-2 py-1.5 shrink-0">
            <span className="truncate text-[8.5px] font-semibold tracking-tight">
              @{tile.handle}
            </span>
            <PlatformGlyph platform="instagram" className="size-2.5 shrink-0" />
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden bg-zinc-200 dark:bg-zinc-900">
            <img
              src={tile.image}
              alt={tile.text ?? ""}
              draggable={false}
              loading="eager"
              decoding="async"
              className={`h-full w-full object-cover ${tile.imagePosition ?? "object-center"}`}
            />
          </div>
          <div className={`shrink-0 px-2 py-1.5 ${compact ? "text-[7px]" : "text-[8.5px]"} leading-[1.28]`}>
            <div className="flex items-center gap-2 font-medium tabular-nums mb-0.5">
              <span className="inline-flex items-center gap-0.5">
                <Heart className="size-2.5 fill-rose-500 text-rose-500" />
                {tile.likes}
              </span>
              {tile.comments && !compact && (
                <span className="inline-flex items-center gap-0.5 opacity-60">
                  <MessageCircle className="size-2.5" />
                  {tile.comments}
                </span>
              )}
            </div>
            <p className={`${compact ? "line-clamp-1" : "line-clamp-2"} opacity-82`}>
              {tile.text}
            </p>
          </div>
        </div>
      );
    }

    /* Facebook photo post */
    case "fb-post": {
      const isTall = tile.height > tile.width;
      return (
        <div
          style={frameStyle}
          className={`flex flex-col overflow-hidden rounded-none select-none ${cardSurface} ${shadowClass}`}
        >
          <div className="flex items-center justify-between gap-1 px-2 py-1 shrink-0">
            <div className="truncate text-[8px] leading-tight">
              <span className="font-semibold">{tile.author}</span>{" "}
              <span className="opacity-55">· {tile.time}</span>
            </div>
            <PlatformGlyph platform="facebook" className="size-2.5 shrink-0" />
          </div>
          <p className={`px-2 pb-1 shrink-0 text-[7.5px] leading-[1.24] opacity-85 ${isTall ? "line-clamp-2" : "line-clamp-1"}`}>
            {tile.text}
          </p>
          <div className="relative flex-1 min-h-0 overflow-hidden bg-zinc-200 dark:bg-zinc-900">
            <img
              src={tile.image}
              alt={tile.text ?? ""}
              draggable={false}
              loading="eager"
              decoding="async"
              className={`h-full w-full object-cover ${tile.imagePosition ?? "object-center"}`}
            />
          </div>
          <div className="flex items-center justify-between px-2 py-1 text-[7px] opacity-65 tabular-nums shrink-0">
            <span className="inline-flex items-center gap-0.5">
              <ThumbsUp className="size-2 text-blue-600 dark:text-blue-400" />
              {tile.likes}
            </span>
            <span>{tile.comments} comments</span>
          </div>
        </div>
      );
    }

    /* Compact Facebook overlap tile */
    case "fb-compact":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col overflow-hidden rounded-none select-none ${cardSurface} ${shadowClass}`}
        >
          <div className="relative flex-1 min-h-0 overflow-hidden">
            <img
              src={tile.image}
              alt={tile.text ?? ""}
              draggable={false}
              loading="eager"
              decoding="async"
              className={`h-full w-full object-cover ${tile.imagePosition ?? "object-center"}`}
            />
            <span className="absolute right-1 top-1 bg-white/90 p-0.5">
              <PlatformGlyph platform="facebook" className="size-2" />
            </span>
          </div>
          <div className="px-1.5 py-1 text-[6.5px] leading-tight shrink-0">
            <div className="font-semibold truncate">{tile.author}</div>
            <div className="opacity-70 truncate">{tile.text}</div>
          </div>
        </div>
      );

    /* LinkedIn photo post */
    case "li-photo":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col overflow-hidden rounded-none select-none ${cardSurface} ${shadowClass}`}
        >
          <div className="flex items-center justify-between gap-1 px-1.5 py-1 shrink-0">
            <div className="truncate text-[7px] leading-tight">
              <span className="font-semibold">{tile.author}</span>{" "}
              <span className="opacity-55">· {tile.sublabel}</span>
            </div>
            <PlatformGlyph platform="linkedin" className="size-2.5 shrink-0" />
          </div>
          <div className="flex flex-1 min-h-0 gap-1.5 px-1.5 pb-1.5">
            <img
              src={tile.image}
              alt=""
              draggable={false}
              loading="eager"
              decoding="async"
              className="h-full w-[44%] object-cover object-top shrink-0"
            />
            <p className="text-[7.5px] leading-[1.28] opacity-85 line-clamp-4 self-center">
              {tile.text}
            </p>
          </div>
        </div>
      );

    /* LinkedIn text post */
    case "li-post":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col justify-between overflow-hidden rounded-none p-2 select-none ${cardSurface} ${shadowClass}`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="truncate text-[7.5px] font-semibold">
              {tile.author} <span className="font-normal opacity-50">· {tile.time}</span>
            </span>
            <PlatformGlyph platform="linkedin" className="size-2.5 shrink-0" />
          </div>
          <p className="text-[8.5px] leading-[1.3] opacity-88 line-clamp-3">
            {tile.text}
          </p>
          <div className="flex items-center justify-between text-[7px] opacity-60 tabular-nums">
            <span className="inline-flex items-center gap-0.5">
              <ThumbsUp className="size-2 text-sky-600 dark:text-sky-400" />
              {tile.likes}
            </span>
            <span>{tile.comments} comments</span>
          </div>
        </div>
      );

    /* X (Twitter) compact text post */
    case "x-post":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col justify-between overflow-hidden rounded-none p-2 select-none ${cardSurface} ${shadowClass}`}
        >
          <div className="flex items-center justify-between gap-1 text-[7.5px]">
            <span className="truncate">
              <span className="font-semibold">{tile.author}</span>{" "}
              <span className="opacity-55">{tile.handle} · {tile.time}</span>
            </span>
            <PlatformGlyph platform="x" className="size-2.5 shrink-0" />
          </div>
          <p className="text-[8.5px] leading-[1.28] line-clamp-2 opacity-90">
            {tile.text}
          </p>
          <div className="flex items-center gap-2.5 text-[7px] opacity-60 tabular-nums">
            <span className="inline-flex items-center gap-0.5">
              <MessageCircle className="size-2" />
              {tile.comments}
            </span>
            <span className="inline-flex items-center gap-0.5">
              <Repeat2 className="size-2.5" />
              {tile.reposts}
            </span>
            <span className="inline-flex items-center gap-0.5">
              <Heart className="size-2" />
              {tile.likes}
            </span>
          </div>
        </div>
      );

    /* X (Twitter) thin top-edge horizontal strip post */
    case "x-strip":
      return (
        <div
          style={frameStyle}
          className={`flex items-center gap-2.5 overflow-hidden rounded-none px-3 select-none ${cardSurface} ${shadowClass}`}
        >
          <PlatformGlyph platform="x" className="size-3 shrink-0" />
          <div className="min-w-0 flex-1 leading-tight">
            <div className="text-[7px] opacity-55">
              <span className="font-semibold opacity-100">{tile.handle}</span> · {tile.time}
            </div>
            <p className="truncate text-[9px] font-medium">{tile.text}</p>
          </div>
        </div>
      );

    /* YouTube video post */
    case "yt-post":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col overflow-hidden rounded-none select-none ${cardSurface} ${shadowClass}`}
        >
          <div className="relative flex-1 min-h-0 overflow-hidden bg-zinc-900">
            <img
              src={tile.image}
              alt={tile.text ?? ""}
              draggable={false}
              loading="eager"
              decoding="async"
              className={`h-full w-full object-cover ${tile.imagePosition ?? "object-center"}`}
            />
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <span className="flex size-6 items-center justify-center rounded-full bg-white/92 text-zinc-950">
                <Play className="size-2.5 translate-x-[0.5px] fill-zinc-950" />
              </span>
            </div>
            <span className="absolute right-1 bottom-1 bg-black/80 px-1 py-[0.5px] text-[7px] tabular-nums text-white">
              {tile.duration}
            </span>
          </div>
          <div className="flex items-center justify-between gap-1 px-2 py-1 shrink-0">
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[8px] font-semibold">{tile.text}</div>
              <div className="truncate text-[6.5px] opacity-55">{tile.sublabel}</div>
            </div>
            <PlatformGlyph platform="youtube" className="size-3 shrink-0" />
          </div>
        </div>
      );

    /* Tiny Instagram Live / Drop story tag */
    case "promo-pop":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col justify-between overflow-hidden rounded-none bg-[#e11d2a] text-white p-1.5 select-none ring-1 ring-white/25 shadow-[0_22px_50px_-8px_rgba(225,29,42,0.48),0_0_24px_-4px_rgba(225,29,42,0.38)]`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[7px] font-bold tracking-[0.14em]">{tile.label}</span>
            <SiInstagram className="size-2.5 text-white" />
          </div>
          <span className="text-[9.5px] font-bold uppercase tracking-[0.06em] leading-none">
            {tile.text}
          </span>
        </div>
      );

    /* Narrow vertical Instagram Story strip */
    case "ig-story-strip":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col items-center justify-between overflow-hidden rounded-none bg-[#17171d] text-white py-2.5 px-1.5 select-none ${shadowClass}`}
        >
          <SiInstagram className="size-2.5 text-white/85" />
          <span className="text-[7px] opacity-65">{tile.handle}</span>
          <span className="h-8 w-px bg-white/25" />
          <span className="text-[7px] font-medium tracking-[0.18em]">{tile.label}</span>
          <span className="text-[6px] uppercase tracking-[0.2em] opacity-65">
            {tile.sublabel}
          </span>
        </div>
      );

    /* Tiny X/Threads micro-stamp */
    case "mini-stamp":
      return (
        <div
          style={frameStyle}
          className={`flex flex-col justify-between overflow-hidden rounded-none bg-[#f2f1ec] dark:bg-[#19191b] text-[#141413] dark:text-[#f2f1ec] p-1 select-none ${shadowClass}`}
        >
          <SiX className="size-2 opacity-80" />
          <span className="font-serif text-[11px] leading-none text-right">
            {tile.label}
          </span>
        </div>
      );
  }
});

export default ReferenceTile;
