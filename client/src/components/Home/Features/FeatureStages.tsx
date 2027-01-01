import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import imgCafe from "../../../assets/hero/cafe-lifestyle.jpg";
import imgFashion from "../../../assets/hero/fashion-street.jpg";

const LinkedInGlyph = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const StudioFrame = ({
  label,
  status,
  children,
}: {
  label: string;
  status: string;
  children: React.ReactNode;
}) => (
  <div className="w-full overflow-hidden rounded-[2px] border border-[#D8D6CF] bg-[#FFFFFF] text-[#171717]">
    <div className="flex items-center justify-between border-b border-[#E5E2DA] bg-[#F5F3EE] px-4 py-3">
      <div className="flex items-center gap-2.5">
        <span className="size-1.5 rounded-full bg-[#E13D2C]" aria-hidden="true" />
        <span className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.18em] text-[#52504C]">
          {label}
        </span>
      </div>
      <span className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.14em] text-[#85837E]">
        {status}
      </span>
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </div>
);

/* ── Feature 01: Multi-platform publishing ── */
export const MultiPlatformStage = () => {
  const accounts = [
    { name: "Instagram", handle: "@atelier.verve", role: "Brand feed", sync: "Synced 1m ago", Icon: SiInstagram, initials: "AV" },
    { name: "LinkedIn", handle: "Atelier Verve Studio", role: "Company page", sync: "Synced 2m ago", Icon: LinkedInGlyph, initials: "LI" },
    { name: "Facebook", handle: "Atelier Verve", role: "Community page", sync: "Synced 3m ago", Icon: SiFacebook, initials: "FB" },
    { name: "X", handle: "@atelierverve", role: "Updates", sync: "Synced 1m ago", Icon: SiX, initials: "AV" },
  ];

  return (
    <StudioFrame label="Workspace · Accounts" status="4 / 4 connected">
      <div className="divide-y divide-[#EAE8E2]">
        {accounts.map(({ name, handle, role, sync, Icon, initials }) => (
          <div
            key={name}
            className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#D8D6CF] bg-[#F5F3EE] font-['IBM_Plex_Mono',monospace] text-[10px] font-medium text-[#171717]">
                {initials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Icon className="size-3.5 text-[#171717]/85 shrink-0" />
                  <span className="truncate text-[14px] font-medium tracking-[-0.01em] text-[#171717]">
                    {name}
                  </span>
                  <span className="hidden sm:inline truncate text-[12px] text-[#85837E]">
                    {handle}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-[#85837E]">
                  {role} · {sync}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.12em] text-[#171717]">
              <span className="size-1.5 rounded-full bg-[#2F6F4E]" />
              Active
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#EAE8E2] pt-4">
        <div className="flex items-center gap-2 text-[12px] text-[#52504C]">
          <RefreshCw className="size-3.5 text-[#E13D2C]" />
          Unified publishing queue ready
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D6CF] bg-[#F5F3EE] px-3 py-1 text-[11px] text-[#171717]">
          <Plus className="size-3" />
          Connect
        </span>
      </div>
    </StudioFrame>
  );
};

/* ── Feature 01: Smart Scheduling ── */
export const SmartSchedulingStage = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const slots = [
    { d: "12" },
    { d: "13", tag: "IG · 09:00", active: false },
    { d: "14" },
    { d: "15", tag: "LI · 12:30", active: false },
    { d: "16" },
    { d: "17", tag: "X · 18:00", active: false },
    { d: "18", tag: "All · 09:30", active: true },
  ];

  return (
    <StudioFrame label="Scheduler · Queue" status="4 queued">
      <div className="overflow-x-auto -mx-1 px-1">
        <div className="min-w-[420px] sm:min-w-0">
          <div className="grid grid-cols-7 gap-1.5 text-center font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.14em] text-[#85837E] mb-2">
            {days.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {slots.map((s) => (
              <div
                key={s.d}
                className={`min-h-[82px] border p-1.5 flex flex-col justify-between ${
                  s.active
                    ? "border-[#E13D2C]/70 bg-[#FDF4F2]"
                    : "border-[#E5E2DA] bg-[#FAF9F6]"
                }`}
              >
                <span
                  className={`font-['IBM_Plex_Mono',monospace] text-[10px] tabular-nums ${
                    s.active ? "text-[#171717] font-medium" : "text-[#85837E]"
                  }`}
                >
                  {s.d}
                </span>
                {s.tag && (
                  <span
                    className={`px-1 py-0.5 text-[7.5px] font-medium truncate ${
                      s.active
                        ? "bg-[#E13D2C] text-white"
                        : "bg-[#EAE8E2] text-[#171717]"
                    }`}
                  >
                    {s.tag}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#EAE8E2] pt-4">
        <div className="flex items-center gap-2.5 text-[12px] text-[#171717]">
          <Calendar className="size-3.5 text-[#E13D2C] shrink-0" />
          <span>Next run: Sun, Oct 18 · 09:30</span>
        </div>
        <div className="flex items-center gap-2.5 sm:justify-end text-[12px] text-[#85837E]">
          <Clock className="size-3.5 shrink-0" />
          <span>Auto-queue across 4 feeds</span>
        </div>
      </div>
    </StudioFrame>
  );
};

/* ── Feature 02: AI Content Generator ── */
export const AIGeneratorStage = () => (
  <StudioFrame label="AI Composer · Draft" status="Generated">
    <div className="border-b border-[#EAE8E2] pb-4">
      <div className="font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.16em] text-[#85837E]">
        Prompt
      </div>
      <p className="mt-1.5 text-[13px] text-[#171717]">
        “Launch post for our autumn linen collection in a calm editorial tone.”
      </p>
    </div>

    <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
      <div className="sm:col-span-7 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between font-['IBM_Plex_Mono',monospace] text-[9px] uppercase tracking-[0.16em] text-[#E13D2C]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-3" />
              Caption ready
            </span>
            <span className="text-[#85837E]">Editorial</span>
          </div>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#171717]">
            Autumn tailoring in neutral linen. Structured silhouettes designed for quiet mornings and long city days.
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 font-['IBM_Plex_Mono',monospace] text-[9.5px] text-[#85837E]">
          <span>#AutumnEdit</span>
          <span>#MinimalStyle</span>
          <span>#Lookbook</span>
        </div>
      </div>

      <div className="sm:col-span-5 flex flex-col overflow-hidden border border-[#D8D6CF] bg-[#FAF9F6]">
        <img
          src={imgFashion}
          alt="Generated visual preview"
          loading="lazy"
          decoding="async"
          className="h-36 sm:h-full w-full object-cover object-top"
        />
        <div className="flex items-center justify-between px-2.5 py-2 text-[9.5px] text-[#85837E]">
          <span className="inline-flex items-center gap-1">
            <ImageIcon className="size-3 text-[#171717]" />
            visual-01.jpg
          </span>
          <span className="text-[#2F6F4E]">Ready</span>
        </div>
      </div>
    </div>
  </StudioFrame>
);

/* ── Feature 03: Activity Dashboard ── */
export const AnalyticsStage = () => {
  const platformBars = [
    { name: "Instagram", pct: 86, val: "124.2k" },
    { name: "LinkedIn", pct: 64, val: "78.4k" },
    { name: "X", pct: 52, val: "51.8k" },
    { name: "Facebook", pct: 38, val: "30.2k" },
  ];

  return (
    <StudioFrame label="Dashboard · Analytics" status="Last 30 days">
      <div className="grid grid-cols-3 gap-4 border-b border-[#EAE8E2] pb-5">
        {[
          { k: "Published", v: "142", d: "+24" },
          { k: "Total reach", v: "284.6k", d: "+38%" },
          { k: "Engagement", v: "6.4%", d: "+1.2%" },
        ].map((m) => (
          <div key={m.k}>
            <div className="font-['IBM_Plex_Mono',monospace] text-[9.5px] uppercase tracking-[0.14em] text-[#85837E]">
              {m.k}
            </div>
            <div className="mt-1.5 text-2xl sm:text-3xl font-light tracking-[-0.03em] text-[#171717] tabular-nums">
              {m.v}
            </div>
            <div className="mt-1 inline-flex items-center gap-1 font-['IBM_Plex_Mono',monospace] text-[10px] text-[#E13D2C]">
              <TrendingUp className="size-3" />
              {m.d}
            </div>
          </div>
        ))}
      </div>

      {/* Minimal hairline line chart */}
      <div className="pt-5">
        <div className="mb-2 flex items-center justify-between font-['IBM_Plex_Mono',monospace] text-[9.5px] uppercase tracking-[0.14em] text-[#85837E]">
          <span>Reach trajectory</span>
          <span className="text-[#171717]">Oct 01 — Oct 30</span>
        </div>
        <svg viewBox="0 0 420 96" className="h-[88px] w-full overflow-visible" aria-hidden="true">
          <g stroke="rgba(23,23,23,0.08)" strokeWidth="1">
            <line x1="0" y1="20" x2="420" y2="20" />
            <line x1="0" y1="54" x2="420" y2="54" />
            <line x1="0" y1="88" x2="420" y2="88" />
          </g>
          <path
            d="M0 78 L58 68 L116 71 L176 48 L236 52 L296 34 L356 22 L420 12"
            fill="none"
            stroke="#171717"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="356" cy="22" r="3" fill="#FFFFFF" stroke="#171717" strokeWidth="1.5" />
          <circle cx="420" cy="12" r="4" fill="#E13D2C" />
        </svg>
      </div>

      {/* Platform breakdown */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 border-t border-[#EAE8E2] pt-4">
        {platformBars.map((p) => (
          <div key={p.name} className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#52504C]">{p.name}</span>
              <span className="font-['IBM_Plex_Mono',monospace] text-[10px] text-[#85837E] tabular-nums">
                {p.val}
              </span>
            </div>
            <div className="h-[2px] w-full bg-[#E5E2DA]">
              <div className="h-full bg-[#171717]" style={{ width: `${p.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </StudioFrame>
  );
};

/* ── Feature 03: Instant publishing ── */
export const InstantPublishStage = () => {
  const targets = [
    { name: "Instagram", handle: "@atelier.verve", time: "09:30:02", Icon: SiInstagram },
    { name: "LinkedIn", handle: "Atelier Verve", time: "09:30:03", Icon: LinkedInGlyph },
    { name: "Facebook", handle: "Atelier Verve", time: "09:30:04", Icon: SiFacebook },
    { name: "X", handle: "@atelierverve", time: "09:30:04", Icon: SiX },
  ];

  return (
    <StudioFrame label="Scheduler · Instant run" status="Delivered">
      <div className="flex items-start gap-4 border-b border-[#EAE8E2] pb-5">
        <img
          src={imgCafe}
          alt="Post preview"
          loading="lazy"
          decoding="async"
          className="h-20 w-20 shrink-0 rounded-lg object-cover border border-[#D8D6CF]"
        />
        <div className="min-w-0 flex-1">
          <div className="font-['IBM_Plex_Mono',monospace] text-[9.5px] uppercase tracking-[0.14em] text-[#E13D2C]">
            ● Published live
          </div>
          <p className="mt-1.5 text-[14px] leading-snug text-[#171717]">
            Quiet Sunday morning at the studio. New autumn issue drops tomorrow at noon.
          </p>
          <div className="mt-3 h-[2px] w-full bg-[#E5E2DA]">
            <div className="h-full w-full bg-[#2F6F4E]" />
          </div>
        </div>
      </div>

      <div className="mt-4 divide-y divide-[#EAE8E2]">
        {targets.map(({ name, handle, time, Icon }) => (
          <div key={name} className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <Icon className="size-3.5 text-[#171717]/80 shrink-0" />
              <span className="text-[13px] text-[#171717]">{name}</span>
              <span className="hidden sm:inline truncate text-[11.5px] text-[#85837E]">
                {handle}
              </span>
            </div>
            <div className="flex items-center gap-2 font-['IBM_Plex_Mono',monospace] text-[10px] text-[#85837E] tabular-nums">
              <span>{time}</span>
              <CheckCircle2 className="size-3.5 text-[#2F6F4E]" />
            </div>
          </div>
        ))}
      </div>
    </StudioFrame>
  );
};

/* ── Feature 04: Hashtag suggestions ── */
export const HashtagStage = () => {
  const groups = [
    {
      cat: "Brand",
      tags: [
        { tag: "#AtelierVerve", selected: true },
        { tag: "#QuietTailoring", selected: true },
      ],
    },
    {
      cat: "Reach",
      tags: [
        { tag: "#EditorialStyle", selected: true },
        { tag: "#MinimalFashion", selected: false },
        { tag: "#AutumnCollection", selected: true },
      ],
    },
    {
      cat: "Niche",
      tags: [
        { tag: "#IndependentDesign", selected: false },
        { tag: "#SlowLuxury", selected: true },
        { tag: "#StudioLife", selected: false },
      ],
    },
  ];

  return (
    <StudioFrame label="Composer · Hashtags" status="5 selected">
      <div className="flex items-start gap-3.5 border-b border-[#EAE8E2] pb-4">
        <img
          src={imgFashion}
          alt="Campaign creative"
          loading="lazy"
          decoding="async"
          className="h-20 w-16 shrink-0 rounded-md object-cover object-top border border-[#D8D6CF]"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] leading-relaxed text-[#171717]">
            Autumn tailoring in neutral linen. Structured silhouettes made for unhurried days.
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#E13D2C]">
            #AtelierVerve #QuietTailoring #EditorialStyle #AutumnCollection #SlowLuxury
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-3.5">
        {groups.map((g) => (
          <div key={g.cat} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="w-16 shrink-0 font-['IBM_Plex_Mono',monospace] text-[9.5px] uppercase tracking-[0.16em] text-[#85837E]">
              {g.cat}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {g.tags.map(({ tag, selected }) => (
                <span
                  key={tag}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] ${
                    selected
                      ? "border-[#171717] bg-[#171717] text-[#F5F3EE] font-medium"
                      : "border-[#D8D6CF] bg-transparent text-[#52504C]"
                  }`}
                >
                  {selected && <Check className="size-2.5" />}
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#EAE8E2] pt-3.5">
        <span className="font-['IBM_Plex_Mono',monospace] text-[10px] uppercase tracking-[0.12em] text-[#85837E]">
          Relevant to caption
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D6CF] px-3 py-1 text-[11px] text-[#171717]">
          <Copy className="size-3" />
          Copy all tags
        </span>
      </div>
    </StudioFrame>
  );
};
