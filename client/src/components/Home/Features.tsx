import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import {
  BarChart3Icon,
  CalendarDaysIcon,
  Check,
  CheckCircle2Icon,
  Clock,
  Copy,
  HashIcon,
  Image as ImageIcon,
  Share2Icon,
  SparklesIcon,
  TrendingUp,
  Wand2Icon,
  ZapIcon,
} from "lucide-react";
import imgCafe from "../../assets/hero/cafe-lifestyle.jpg";
import imgFashion from "../../assets/hero/fashion-street.jpg";
import LiveUsersCounter from "./LiveUsersNow";

const LinkedInGlyph = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

interface BounceCardProps {
  className?: string;
  children: ReactNode;
}

const BounceCard = ({ className = "", children }: BounceCardProps) => (
  <motion.div
    whileHover={{ scale: 0.985, rotate: "-0.4deg" }}
    transition={{ type: "spring", stiffness: 300, damping: 24 }}
    className={`group relative min-h-[340px] sm:min-h-[360px] cursor-pointer overflow-hidden rounded-3xl bg-surface border border-line p-6 sm:p-8 shadow-[0_14px_34px_-20px_rgba(23,21,18,0.14)] dark:shadow-[0_22px_48px_-22px_rgba(0,0,0,0.75)] ${className}`}
  >
    {children}
  </motion.div>
);

const CardHeader = ({
  icon: Icon,
  title,
  description,
  iconBg,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  iconBg: string;
}) => (
  <div className="relative z-10 text-center flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
    <div
      className={`mb-2.5 inline-flex size-9 items-center justify-center rounded-xl text-[#f5f2ec] border border-white/10 ${iconBg}`}
    >
      <Icon className="size-4" />
    </div>
    <h3 className="text-2xl sm:text-[26px] font-serif font-normal tracking-tight text-fg leading-tight">
      {title}
    </h3>
    <p className="mt-1 max-w-md text-xs sm:text-[13px] text-muted leading-relaxed">
      {description}
    </p>
  </div>
);

/**
 * Rising realistic app window preview revealed sharply on card hover.
 * Mirrors the exact dark matte UI mockup style from the showcase.
 */
const HoverPreviewWindow = ({
  title,
  badge,
  shellBg,
  children,
}: {
  title: string;
  badge: string;
  shellBg: string;
  children: ReactNode;
}) => (
  <div
    className={`absolute bottom-0 left-4 right-4 sm:left-5 sm:right-5 top-[146px] sm:top-[150px] translate-y-10 rounded-t-2xl border border-white/[0.11] ${shellBg} text-[#f2eee6] shadow-[0_26px_65px_-20px_rgba(0,0,0,0.85)] transition-all duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-2 group-hover:rotate-[0.9deg] group-hover:border-[#c8a97e]/35`}
  >
    <div className="flex items-center justify-between border-b border-white/[0.07] bg-black/25 px-3.5 py-2 rounded-t-2xl">
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/18" />
          <span className="size-2 rounded-full bg-white/18" />
          <span className="size-2 rounded-full bg-white/18" />
        </div>
        <span className="text-[10px] font-medium tracking-wide text-[#c7bfb2]">
          {title}
        </span>
      </div>
      <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[9px] font-medium text-[#d4b483]">
        {badge}
      </span>
    </div>
    <div className="p-3.5 sm:p-4">{children}</div>
  </div>
);

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 md:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
    >
      {/* Live Users Now counter above heading */}
      <div className="mb-8 flex justify-center">
        <LiveUsersCounter />
      </div>

      {/* Editorial header — zero gradients */}
      <div className="mb-12 flex flex-col items-center text-center md:flex-row md:items-end md:justify-between md:text-left gap-5">
        <h2 className="max-w-xl text-4xl sm:text-5xl font-medium tracking-tight leading-[1.08] text-fg">
          Grow faster with our{" "}
          <span className="font-serif italic text-muted">
            all-in-one scheduler
          </span>
        </h2>
        <motion.a
          href="#how-it-works"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="whitespace-nowrap rounded-full bg-inverse px-6 py-2.5 text-sm font-medium text-inverse-fg transition-opacity hover:opacity-88"
        >
          See how to use it
        </motion.a>
      </div>

      {/* Row 1: 4 / 8 */}
      <div className="mb-4 grid grid-cols-12 gap-4">
        {/* AI Composer */}
        <BounceCard className="col-span-12 md:col-span-4">
          <CardHeader
            icon={Wand2Icon}
            title="AI Composer"
            description="Generate on-brand captions and ideas in seconds."
            iconBg="bg-[#23262c]"
          />
          <HoverPreviewWindow title="AI Composer" badge="Polished" shellBg="bg-[#181a1f]">
            <div className="flex gap-2.5">
              <img
                src={imgFashion}
                alt="Draft preview"
                draggable={false}
                className="h-24 w-[72px] shrink-0 rounded-lg object-cover object-top border border-white/10"
              />
              <div className="min-w-0 flex-1 flex flex-col justify-between text-left">
                <div>
                  <span className="inline-flex items-center gap-1 text-[9.5px] text-[#d4b483]">
                    <SparklesIcon className="size-2.5" />
                    Editorial tone
                  </span>
                  <p className="mt-1 text-[10.5px] leading-snug text-[#ece6dc] line-clamp-3">
                    Autumn tailoring in neutral linen. Built for quiet mornings.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] text-[#9c9487]">
                  <ImageIcon className="size-2.5 text-[#c8a97e]" />
                  <span>lookbook-01.jpg · Ready</span>
                </div>
              </div>
            </div>
          </HoverPreviewWindow>
        </BounceCard>

        {/* Smart Scheduling */}
        <BounceCard className="col-span-12 md:col-span-8">
          <CardHeader
            icon={CalendarDaysIcon}
            title="Smart Scheduling"
            description="Queue posts across every platform with one calm calendar and automatic time slots."
            iconBg="bg-[#3c2f24]"
          />
          <HoverPreviewWindow
            title="Content Calendar · October"
            badge="4 Scheduled"
            shellBg="bg-[#211a14]"
          >
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 mb-3">
              {[
                { day: "Mon", d: "12" },
                { day: "Tue", d: "13", tag: "IG 09:00", tone: "bg-[#3d282c] text-[#f0bcc4]" },
                { day: "Wed", d: "14" },
                { day: "Thu", d: "15", tag: "LI 12:30", tone: "bg-[#1f2f40] text-[#b3d1ef]" },
                { day: "Fri", d: "16" },
                { day: "Sat", d: "17", tag: "X 18:00", tone: "bg-[#2e2b27] text-[#e8e2d7]" },
                { day: "Sun", d: "18", active: true, tag: "All 09:30", tone: "bg-[#c8a97e] text-[#141210]" },
              ].map((c) => (
                <div
                  key={c.d}
                  className={`min-h-[68px] rounded-lg border p-1.5 flex flex-col justify-between text-left ${
                    c.active
                      ? "border-[#c8a97e]/60 bg-[#2d251d]"
                      : "border-white/[0.07] bg-black/25"
                  }`}
                >
                  <div className="flex items-center justify-between text-[9px] text-[#9c9487]">
                    <span>{c.day}</span>
                    <span className={c.active ? "text-[#c8a97e] font-semibold" : ""}>{c.d}</span>
                  </div>
                  {c.tag && (
                    <span className={`rounded px-1 py-0.5 text-[7.5px] font-semibold truncate ${c.tone}`}>
                      {c.tag}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-black/25 px-3 py-1.5 text-[10px]">
              <span className="inline-flex items-center gap-1.5 text-[#c7bfb2]">
                <Clock className="size-3 text-[#c8a97e]" />
                Next publish: Sun, Oct 18 · 09:30 AM
              </span>
              <span className="text-[#8fd1ae] font-medium">Queued</span>
            </div>
          </HoverPreviewWindow>
        </BounceCard>
      </div>

      {/* Row 2: 8 / 4 */}
      <div className="mb-4 grid grid-cols-12 gap-4">
        {/* Multi-Platform Publishing */}
        <BounceCard className="col-span-12 md:col-span-8">
          <CardHeader
            icon={Share2Icon}
            title="Multi-Platform Publishing"
            description="Connect Instagram, LinkedIn, X, and Facebook — manage every profile from one view."
            iconBg="bg-[#1f332c]"
          />
          <HoverPreviewWindow
            title="Connected Accounts"
            badge="4 Active"
            shellBg="bg-[#14201c]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { name: "Instagram", handle: "@maison.verve", meta: "48.2k · 2m ago", Icon: SiInstagram, tone: "text-[#e59aa5]" },
                { name: "LinkedIn", handle: "Claire Park", meta: "12.8k · 2m ago", Icon: LinkedInGlyph, tone: "text-[#8cb6df]" },
                { name: "Facebook", handle: "Design Forum", meta: "29.4k · 4m ago", Icon: SiFacebook, tone: "text-[#92aef0]" },
                { name: "X / Twitter", handle: "@devonships", meta: "19.1k · 1m ago", Icon: SiX, tone: "text-[#e7e2d9]" },
              ].map(({ name, handle, meta, Icon, tone }) => (
                <div
                  key={name}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-black/25 px-3 py-2 text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]">
                      <Icon className={`size-3.5 ${tone}`} />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-medium text-[#f2eee6]">
                        {name} · <span className="text-[#9c9487] font-normal">{handle}</span>
                      </div>
                      <div className="text-[9px] text-[#8d8578]">{meta}</div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1f332c] border border-[#5ca37d]/30 px-2 py-0.5 text-[9px] text-[#8fd1ae]">
                    <span className="size-1.5 rounded-full bg-[#5ca37d]" />
                    Synced
                  </span>
                </div>
              ))}
            </div>
          </HoverPreviewWindow>
        </BounceCard>

        {/* Activity Analytics */}
        <BounceCard className="col-span-12 md:col-span-4">
          <CardHeader
            icon={BarChart3Icon}
            title="Activity Analytics"
            description="Track published posts, reach, and growth in one view."
            iconBg="bg-[#3d2124]"
          />
          <HoverPreviewWindow
            title="Performance"
            badge="30 days"
            shellBg="bg-[#221618]"
          >
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-[9px] uppercase tracking-wider text-[#9c9487]">Reach</div>
                <div className="font-serif text-2xl text-[#f2eee6] tabular-nums">284.6k</div>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] text-[#8fd1ae]">
                <TrendingUp className="size-3" />
                +38%
              </span>
            </div>
            <svg viewBox="0 0 240 58" className="mt-2 h-14 w-full overflow-visible" aria-hidden="true">
              <path
                d="M0 50 L36 42 L72 45 L110 28 L150 32 L188 18 L224 8 L240 11 L240 56 L0 56 Z"
                fill="rgba(200,169,126,0.12)"
              />
              <path
                d="M0 50 L36 42 L72 45 L110 28 L150 32 L188 18 L224 8 L240 11"
                fill="none"
                stroke="#c8a97e"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="224" cy="8" r="3.5" fill="#c8a97e" />
            </svg>
          </HoverPreviewWindow>
        </BounceCard>
      </div>

      {/* Row 3: 4 / 8 */}
      <div className="grid grid-cols-12 gap-4">
        {/* Instant Publishing */}
        <BounceCard className="col-span-12 md:col-span-4">
          <CardHeader
            icon={ZapIcon}
            title="Instant Publishing"
            description="Go live right now or schedule for peak hours."
            iconBg="bg-[#1d2838]"
          />
          <HoverPreviewWindow
            title="Publishing Run"
            badge="4 / 4"
            shellBg="bg-[#141b25]"
          >
            <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-black/25 p-2 text-left">
              <img
                src={imgCafe}
                alt="Published creative"
                draggable={false}
                className="size-9 shrink-0 rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="truncate font-medium text-[#f2eee6]">Sunday Edit</span>
                  <span className="text-[#8fd1ae]">100%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/10">
                  <div className="h-full w-full rounded-full bg-[#5ca37d]" />
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-[#a4c2e6]">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2Icon className="size-3 text-[#5ca37d]" />
                Published to all 4 feeds
              </span>
              <Check className="size-3 text-[#5ca37d]" />
            </div>
          </HoverPreviewWindow>
        </BounceCard>

        {/* Hashtag Suggestions */}
        <BounceCard className="col-span-12 md:col-span-8">
          <CardHeader
            icon={HashIcon}
            title="Hashtag Suggestions"
            description="Discover relevant, high-performing tags tailored to your audience and niche."
            iconBg="bg-[#2d2926]"
          />
          <HoverPreviewWindow
            title="Suggested Tags"
            badge="AI curated"
            shellBg="bg-[#1d1a18]"
          >
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {[
                { tag: "#ContentStrategy", hot: true },
                { tag: "#SocialMediaTips", hot: true },
                { tag: "#CreatorEconomy", hot: false },
                { tag: "#BrandGrowth", hot: true },
                { tag: "#Storytelling", hot: false },
                { tag: "#BuildInPublic", hot: false },
                { tag: "#DigitalMarketing", hot: false },
              ].map(({ tag, hot }) => (
                <span
                  key={tag}
                  className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium ${
                    hot
                      ? "border-[#c8a97e]/45 bg-[#2d251d] text-[#f2eee6]"
                      : "border-white/10 bg-white/[0.05] text-[#c7bfb2]"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.07] pt-2 text-[10px] text-[#9c9487]">
              <span>3 high-relevance tags selected</span>
              <span className="inline-flex items-center gap-1 text-[#c8a97e]">
                <Copy className="size-3" />
                Copy to composer
              </span>
            </div>
          </HoverPreviewWindow>
        </BounceCard>
      </div>
    </section>
  );
}
