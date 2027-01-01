import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  HashIcon,
  ImageIcon,
  PlayIcon,
  UploadIcon,
  VideoIcon,
} from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiX,
} from "@icons-pack/react-simple-icons";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

import imgArch from "../../../assets/hero/arch-geometry.jpg";
import imgBlazer from "../../../assets/hero/blazer-outdoor.jpg";
import imgCafe from "../../../assets/hero/cafe-lifestyle.jpg";
import imgFashion from "../../../assets/hero/fashion-street.jpg";
import imgFragrance from "../../../assets/hero/product-fragrance.jpg";
import imgHouse from "../../../assets/hero/modern-house.jpg";
import imgTravel from "../../../assets/hero/architecture-travel.jpg";

function ConnectPlatformsVisual() {
  const accounts = [
    {
      name: "Instagram",
      handle: "@northline.studio",
      meta: "12.4K followers",
      avatar: imgBlazer,
      icon: SiInstagram,
    },
    {
      name: "LinkedIn",
      handle: "Northline Studio",
      meta: "4.8K followers",
      avatar: imgHouse,
      icon: LinkedInIcon,
    },
    {
      name: "Facebook",
      handle: "Northline Official",
      meta: "9.1K followers",
      avatar: imgCafe,
      icon: SiFacebook,
    },
    {
      name: "X",
      handle: "@northlinestudio",
      meta: "6.2K followers",
      avatar: imgArch,
      icon: SiX,
    },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0B0B] p-4 sm:p-6">
      <div className="rounded-[6px] border border-white/[0.12] bg-[#141413] p-4 sm:p-5 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div>
            <div className="font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.16em] text-[#9C9991]">
              Workspace
            </div>
            <div className="mt-0.5 text-[15px] font-medium tracking-[-0.02em] text-[#F5F3EE]">
              Connected Platforms
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#1B1B19] px-2.5 py-1 font-['IBM_Plex_Mono',monospace] text-[9px] text-[#F5F3EE]">
            <span className="size-1.5 rounded-full bg-[#E13D2C]" />4 / 4 Active
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {accounts.map((acc) => {
            const Icon = acc.icon;
            return (
              <div
                key={acc.name}
                className="flex flex-col justify-between gap-3 rounded-[5px] border border-white/[0.1] bg-[#1B1B19] p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={acc.avatar}
                      alt={acc.name}
                      className="size-7 rounded-full object-cover object-top"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[11.5px] font-medium text-[#F5F3EE]">
                        {acc.name}
                      </div>
                      <div className="truncate text-[9.5px] text-[#9C9991]">
                        {acc.handle}
                      </div>
                    </div>
                  </div>
                  <Icon className="size-3.5 shrink-0 text-[#F5F3EE]/80" />
                </div>
                <div className="flex items-center justify-between border-t border-white/[0.08] pt-2">
                  <span className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
                    {acc.meta}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9.5px] font-medium text-[#F5F3EE]">
                    <span className="flex size-3 items-center justify-center rounded-full bg-[#F5F3EE] text-[#0B0B0B]">
                      <CheckIcon className="size-2" strokeWidth={3} />
                    </span>
                    Connected
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom strip of ready-to-share real posts */}
      <div className="mt-3 flex items-center justify-between rounded-[6px] border border-white/[0.12] bg-[#141413] px-4 py-2.5">
        <div className="flex -space-x-2">
          {[imgFashion, imgFragrance, imgTravel].map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className="size-8 rounded-[4px] border-2 border-[#141413] object-cover"
            />
          ))}
        </div>
        <div className="text-right">
          <div className="text-[11px] font-medium text-[#F5F3EE]">
            One feed. Four platforms.
          </div>
          <div className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
            Ready to select &amp; publish
          </div>
        </div>
      </div>
    </div>
  );
}

function CreatePostVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center bg-[#0B0B0B] p-4 sm:p-6">
      <div className="relative z-10 rounded-[6px] border border-white/[0.12] bg-[#141413] shadow-[0_22px_50px_-24px_rgba(0,0,0,0.75)]">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3">
          <div className="flex items-center gap-2">
            <img
              src={imgBlazer}
              alt="Northline Studio"
              className="size-7 rounded-full object-cover object-top"
            />
            <div>
              <div className="text-[11.5px] font-medium leading-tight text-[#F5F3EE]">
                Northline Studio
              </div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
                @northline.studio · Draft
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {[
              { Icon: SiInstagram, active: true },
              { Icon: LinkedInIcon, active: true },
              { Icon: SiX, active: true },
              { Icon: SiFacebook, active: false },
            ].map(({ Icon, active }, i) => (
              <span
                key={i}
                className={`flex size-6 items-center justify-center rounded-[4px] border ${
                  active
                    ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#0B0B0B]"
                    : "border-white/[0.12] bg-[#1B1B19] text-[#9C9991]"
                }`}
              >
                <Icon className="size-2.5" />
              </span>
            ))}
          </div>
        </div>

        {/* Real post copy */}
        <div className="px-4 py-4">
          <p className="text-[13px] leading-[1.58] text-[#F5F3EE]">
            Our <span className="font-medium">Autumn Studio Edit</span> drops
            this Friday. Thoughtful layers, quiet textures, and pieces built to
            move seamlessly from morning coffee to late studio sessions.
            <br />
            <br />
            Early access opens at 9:30 AM IST — link in bio.
            <span className="ml-0.5 inline-block h-[14px] w-[1.5px] translate-y-[2px] bg-[#E13D2C]" />
          </p>
          <p className="mt-2.5 text-[12px] text-[#9C9991]">
            #AutumnEdit #DesignStudio #MinimalLiving
          </p>

          {/* Mini attached preview */}
          <div className="mt-4 flex items-center gap-3 rounded-[5px] border border-white/[0.08] bg-[#1B1B19] p-2">
            <img
              src={imgFashion}
              alt="Autumn Studio Edit preview"
              className="size-12 shrink-0 rounded-[4px] object-cover object-top"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] font-medium text-[#F5F3EE]">
                Autumn Studio Edit · AW26
              </div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
                Live preview · 3 platforms selected
              </div>
            </div>
            <span className="mr-1 size-1.5 rounded-full bg-[#E13D2C]" />
          </div>
        </div>

        {/* Toolbar footer */}
        <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2.5">
          <div className="flex items-center gap-3 text-[#9C9991]">
            <ImageIcon className="size-3.5" />
            <VideoIcon className="size-3.5" />
            <HashIcon className="size-3.5" />
            <span className="font-['IBM_Plex_Mono',monospace] text-[9px]">
              178 / 280
            </span>
          </div>
          <span className="rounded-[4px] bg-[#F5F3EE] px-3 py-1.5 text-[10.5px] font-medium text-[#0B0B0B]">
            Save Draft
          </span>
        </div>
      </div>
    </div>
  );
}

function AddMediaVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-[#0B0B0B] p-4 sm:p-6">
      <div className="rounded-[6px] border border-white/[0.12] bg-[#141413] p-4 sm:p-5 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.75)]">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <img
              src={imgBlazer}
              alt=""
              className="size-6 rounded-full object-cover object-top"
            />
            <span className="text-[11.5px] font-medium text-[#F5F3EE]">
              @northline.studio
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.12em] text-[#9C9991]">
            <UploadIcon className="size-3 text-[#E13D2C]" />2 Files Attached
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-[12px] leading-relaxed text-[#C9C6BE]">
          Autumn Studio Edit drops this Friday. First look at the campaign
          stills and behind-the-scenes studio reel.
        </p>

        {/* Real uploaded media dropzone */}
        <div className="mt-3.5 rounded-[5px] border border-dashed border-white/[0.18] bg-[#1B1B19] p-3">
          <div className="grid grid-cols-2 gap-3">
            {/* Image attachment */}
            <div className="overflow-hidden rounded-[5px] border border-white/[0.1] bg-[#141413]">
              <div className="relative h-[132px] sm:h-[154px] overflow-hidden">
                <img
                  src={imgFashion}
                  alt="Uploaded campaign photo"
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute left-2 top-2 rounded-[3px] bg-black/80 px-1.5 py-0.5 font-['IBM_Plex_Mono',monospace] text-[8px] uppercase text-white">
                  IMG
                </span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="truncate text-[9.5px] font-medium text-[#F5F3EE]">
                  autumn-edit.jpg
                </span>
                <span className="font-['IBM_Plex_Mono',monospace] text-[8.5px] text-[#9C9991]">
                  2.4 MB
                </span>
              </div>
            </div>

            {/* Video attachment */}
            <div className="overflow-hidden rounded-[5px] border border-white/[0.1] bg-[#141413]">
              <div className="relative h-[132px] sm:h-[154px] overflow-hidden">
                <img
                  src={imgCafe}
                  alt="Uploaded studio video reel"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#F5F3EE] text-[#0B0B0B] shadow-sm">
                    <PlayIcon className="size-3.5 fill-current ml-0.5" />
                  </span>
                </div>
                <span className="absolute left-2 top-2 rounded-[3px] bg-black/80 px-1.5 py-0.5 font-['IBM_Plex_Mono',monospace] text-[8px] uppercase text-white">
                  MP4
                </span>
                <span className="absolute bottom-2 right-2 rounded-[3px] bg-black/80 px-1.5 py-0.5 font-['IBM_Plex_Mono',monospace] text-[8px] text-white">
                  0:24
                </span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="truncate text-[9.5px] font-medium text-[#F5F3EE]">
                  studio-reel.mp4
                </span>
                <span className="font-['IBM_Plex_Mono',monospace] text-[8.5px] text-[#9C9991]">
                  18 MB
                </span>
              </div>
            </div>
          </div>

          {/* Upload progress bar */}
          <div className="mt-3">
            <div className="mb-1 flex items-center justify-between font-['IBM_Plex_Mono',monospace] text-[8.5px] text-[#9C9991]">
              <span>Upload complete · Instagram &amp; LinkedIn ready</span>
              <span className="text-[#F5F3EE]">100%</span>
            </div>
            <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-white/[0.12]">
              <div className="h-full w-full bg-[#E13D2C]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChooseScheduleVisual() {
  const days = [
    { d: "28", muted: true },
    { d: "29", muted: true },
    { d: "30", muted: true },
    { d: "1" },
    { d: "2" },
    { d: "3" },
    { d: "4" },
    { d: "5" },
    { d: "6" },
    { d: "7" },
    { d: "8", dot: true },
    { d: "9" },
    { d: "10" },
    { d: "11" },
    { d: "12", dot: true },
    { d: "13" },
    { d: "14" },
    { d: "15", dot: true },
    { d: "16" },
    { d: "17" },
    { d: "18", active: true },
    { d: "19" },
    { d: "20" },
    { d: "21" },
    { d: "22", dot: true },
    { d: "23" },
    { d: "24" },
    { d: "25", dot: true },
    { d: "26" },
    { d: "27" },
    { d: "28" },
    { d: "29" },
    { d: "30" },
    { d: "31" },
    { d: "1", muted: true },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 bg-[#0B0B0B] p-4 sm:p-6">
      {/* Real post header being scheduled */}
      <div className="flex items-center gap-3 rounded-[6px] border border-white/[0.12] bg-[#141413] p-3">
        <img
          src={imgFragrance}
          alt="Botanical Drop 03 post"
          className="size-11 shrink-0 rounded-[4px] object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11.5px] font-medium text-[#F5F3EE]">
            Botanical Drop 03 is finally here
          </div>
          <div className="truncate text-[10px] text-[#9C9991]">
            Crafted in small batches for calm everyday rituals.
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-[#F5F3EE]/80">
          <SiInstagram className="size-3" />
          <LinkedInIcon className="size-3" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        {/* Calendar card */}
        <div className="sm:col-span-7 rounded-[6px] border border-white/[0.12] bg-[#141413] p-4 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#F5F3EE]">
              <CalendarIcon className="size-3.5 text-[#9C9991]" />
              October 2026
            </span>
            <span className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
              Oct 18
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-7 text-center font-['IBM_Plex_Mono',monospace] text-[8.5px] text-[#9C9991]">
            {["M", "T", "W", "T", "F", "S", "S"].map((label, i) => (
              <div key={i} className="py-1">
                {label}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-1 text-center text-[10.5px]">
            {days.map((item, i) => (
              <div key={i} className="flex flex-col items-center py-0.5">
                <span
                  className={`flex size-6 items-center justify-center rounded-full ${
                    item.active
                      ? "bg-[#E13D2C] font-medium text-white"
                      : item.muted
                        ? "text-[#4D4C48]"
                        : "text-[#F5F3EE]"
                  }`}
                >
                  {item.d}
                </span>
                {item.dot && !item.active && (
                  <span className="mt-0.5 size-1 rounded-full bg-white/40" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Time picker card */}
        <div className="sm:col-span-5 flex flex-col justify-between rounded-[6px] border border-white/[0.12] bg-[#141413] p-4 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.65)]">
          <div>
            <div className="flex items-center gap-1.5 border-b border-white/[0.08] pb-2.5 text-[12px] font-medium text-[#F5F3EE]">
              <ClockIcon className="size-3.5 text-[#9C9991]" />
              Publish Time
            </div>
            <div className="mt-3 text-[24px] font-light tracking-[-0.03em] text-[#F5F3EE] tabular-nums">
              09:30 AM
            </div>
            <div className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
              IST · UTC +5:30
            </div>
            <div className="mt-3 space-y-1.5">
              {["09:30 AM", "02:00 PM", "06:30 PM"].map((slot, i) => (
                <div
                  key={slot}
                  className={`flex items-center justify-between rounded-[4px] border px-2.5 py-1.5 font-['IBM_Plex_Mono',monospace] text-[9.5px] ${
                    i === 0
                      ? "border-[#F5F3EE] bg-[#F5F3EE] text-[#0B0B0B]"
                      : "border-white/[0.08] bg-[#1B1B19] text-[#C9C6BE]"
                  }`}
                >
                  <span>{slot}</span>
                  {i === 0 && <span className="size-1.5 rounded-full bg-[#E13D2C]" />}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 border-t border-white/[0.08] pt-2 text-[9.5px] text-[#9C9991]">
            Selected for Oct 18, 2026
          </div>
        </div>
      </div>
    </div>
  );
}

function ScheduleQueueVisual() {
  const queue = [
    {
      time: "09:30 AM",
      title: "Autumn Studio Edit drops Friday",
      platforms: "IG · LI",
      img: imgFashion,
      state: "Queued",
    },
    {
      time: "02:00 PM",
      title: "Three spaces that shaped our studio",
      platforms: "X · FB",
      img: imgTravel,
      state: "Queued",
    },
    {
      time: "06:30 PM",
      title: "Weekend notes from the courtyard",
      platforms: "IG",
      img: imgHouse,
      state: "Queued",
    },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-center bg-[#0B0B0B] p-4 sm:p-6">
      {/* Confirmed post card */}
      <div className="rounded-[6px] border border-white/[0.12] bg-[#141413] p-4 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.75)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B1B19] px-2.5 py-1 text-[10px] font-medium text-[#F5F3EE]">
            <span className="flex size-3.5 items-center justify-center rounded-full bg-[#E13D2C] text-white">
              <CheckIcon className="size-2.5" strokeWidth={3} />
            </span>
            Post Scheduled
          </span>
          <span className="font-['IBM_Plex_Mono',monospace] text-[9.5px] text-[#9C9991]">
            Oct 18 · 09:30 AM
          </span>
        </div>

        <div className="mt-3 flex gap-3">
          <img
            src={imgFragrance}
            alt="Scheduled botanical post"
            className="size-16 shrink-0 rounded-[5px] object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="text-[12.5px] font-medium text-[#F5F3EE]">
              Botanical Drop 03 is finally here
            </div>
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#C9C6BE]">
              Small-batch fragrance blended with cedarwood, fig leaf, and warm
              amber. Available online this Friday.
            </p>
            <div className="mt-2 flex items-center gap-2 text-[#F5F3EE]/80">
              <SiInstagram className="size-3" />
              <LinkedInIcon className="size-3" />
              <SiX className="size-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Dotted connector */}
      <div className="mx-auto my-2 flex flex-col items-center">
        <span className="h-4 border-l border-dashed border-white/25" />
        <span className="font-['IBM_Plex_Mono',monospace] text-[8.5px] uppercase tracking-[0.18em] text-[#9C9991]">
          Added to Queue
        </span>
      </div>

      {/* Queue list */}
      <div className="space-y-2 rounded-[6px] border border-white/[0.12] bg-[#141413] p-3">
        {queue.map((item) => (
          <div
            key={item.time}
            className="flex items-center gap-3 rounded-[4px] border border-white/[0.08] bg-[#1B1B19] px-2.5 py-2"
          >
            <img
              src={item.img}
              alt={item.title}
              className="size-9 shrink-0 rounded-[3px] object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] font-medium text-[#F5F3EE]">
                {item.title}
              </div>
              <div className="font-['IBM_Plex_Mono',monospace] text-[8.5px] text-[#9C9991]">
                {item.platforms} · {item.state}
              </div>
            </div>
            <span className="shrink-0 font-['IBM_Plex_Mono',monospace] text-[9.5px] text-[#F5F3EE] tabular-nums">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrackPostsVisual() {
  const rows = [
    {
      title: "Autumn Studio Edit drops Friday",
      meta: "Oct 18 · 09:30 AM · IG, LI",
      status: "Scheduled",
      live: false,
      img: imgFashion,
    },
    {
      title: "Botanical Drop 03 · Small batch",
      meta: "Oct 18 · 02:00 PM · IG, X",
      status: "Scheduled",
      live: false,
      img: imgFragrance,
    },
    {
      title: "Sunday studio coffee & layout review",
      meta: "Oct 16 · 10:15 AM · 1.8K views",
      status: "Published",
      live: true,
      img: imgCafe,
    },
    {
      title: "Lisbon daylight notes · Photo essay",
      meta: "Oct 14 · 06:00 PM · 3.2K views",
      status: "Published",
      live: true,
      img: imgTravel,
    },
  ];

  const bars = [38, 52, 44, 68, 61, 82, 74, 92, 66, 79, 88, 96];

  return (
    <div className="flex h-full w-full flex-col justify-center bg-[#0B0B0B] p-4 sm:p-6">
      <div className="overflow-hidden rounded-[6px] border border-white/[0.12] bg-[#141413] shadow-[0_22px_50px_-24px_rgba(0,0,0,0.75)]">
        {/* Tabs header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#F5F3EE] px-2.5 py-1 text-[9.5px] font-medium text-[#0B0B0B]">
              Upcoming (2)
            </span>
            <span className="rounded-full border border-white/[0.14] px-2.5 py-1 text-[9.5px] text-[#9C9991]">
              Published (2)
            </span>
          </div>
          <span className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
            Live log
          </span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/[0.08]">
          {rows.map((row) => (
            <div key={row.title} className="flex items-center gap-3 px-4 py-2.5">
              <img
                src={row.img}
                alt={row.title}
                className="size-10 shrink-0 rounded-[4px] object-cover object-top"
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[11.5px] font-medium text-[#F5F3EE]">
                  {row.title}
                </div>
                <div className="font-['IBM_Plex_Mono',monospace] text-[8.5px] text-[#9C9991]">
                  {row.meta}
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#1B1B19] px-2 py-0.5 text-[9px] font-medium text-[#F5F3EE]">
                <span
                  className={`size-1.5 rounded-full ${
                    row.live ? "bg-[#F5F3EE]" : "bg-[#E13D2C]"
                  }`}
                />
                {row.status}
              </span>
            </div>
          ))}
        </div>

        {/* Activity footer */}
        <div className="border-t border-white/[0.08] bg-[#1B1B19] px-4 py-3">
          <div className="mb-2 flex items-center justify-between text-[10px]">
            <span className="font-medium text-[#F5F3EE]">48 Published · 12 Upcoming</span>
            <span className="font-['IBM_Plex_Mono',monospace] text-[9px] text-[#9C9991]">
              14.6K Reach
            </span>
          </div>
          <div className="flex h-9 items-end gap-1">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-[1.5px] ${
                  i === bars.length - 1 ? "bg-[#E13D2C]" : "bg-[#F5F3EE]/80"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function StepVisual({ stepIndex }: { stepIndex: number }) {
  switch (stepIndex) {
    case 0:
      return <ConnectPlatformsVisual />;
    case 1:
      return <CreatePostVisual />;
    case 2:
      return <AddMediaVisual />;
    case 3:
      return <ChooseScheduleVisual />;
    case 4:
      return <ScheduleQueueVisual />;
    case 5:
    default:
      return <TrackPostsVisual />;
  }
}
