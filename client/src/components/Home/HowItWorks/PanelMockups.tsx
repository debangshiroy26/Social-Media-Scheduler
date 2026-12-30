import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import {
  ArrowRight,
  CalendarDaysIcon,
  Check,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  LayoutDashboardIcon,
  Plus,
  Send,
  Sparkles,
  UserIcon,
  Wand2Icon,
} from "lucide-react";
import imgArchTravel from "../../../assets/hero/architecture-travel.jpg";
import imgCafe from "../../../assets/hero/cafe-lifestyle.jpg";
import imgFashion from "../../../assets/hero/fashion-street.jpg";

const LinkedInGlyph = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const WindowFrame = ({
  route,
  badge,
  children,
}: {
  route: string;
  badge?: string;
  children: React.ReactNode;
}) => (
  <div className="w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#11100e] text-[#f2eee6] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]">
    <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#171512] px-4 py-2.5">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <span className="rounded-md bg-black/35 px-2 py-0.5 font-mono text-[10px] text-[#b6aea2]">
          {route}
        </span>
      </div>
      {badge && (
        <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-medium text-[#d4b483]">
          {badge}
        </span>
      )}
    </div>
    <div className="p-4 sm:p-5">{children}</div>
  </div>
);

/* ── Step 01: Sign In & Open Your Workspace ── */
export const SignInGuideMockup = () => (
  <WindowFrame route="app / login → dashboard" badge="Step 1">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
      {/* Mini Sidebar matching real app Sidebar.tsx */}
      <div className="sm:col-span-5 rounded-xl border border-white/[0.07] bg-[#181613] p-3">
        <div className="mb-3 px-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8d8578]">
          Menu
        </div>
        <div className="space-y-1">
          {[
            { name: "Dashboard", Icon: LayoutDashboardIcon, active: true },
            { name: "Accounts", Icon: UserIcon, active: false },
            { name: "Scheduler", Icon: CalendarDaysIcon, active: false },
            { name: "AI Composer", Icon: Wand2Icon, active: false },
          ].map(({ name, Icon, active }) => (
            <div
              key={name}
              className={`flex items-center gap-2.5 rounded-full px-3 py-2 text-[11px] ${
                active
                  ? "border border-white/10 bg-white/[0.08] font-medium text-[#f2eee6]"
                  : "text-[#8d8578]"
              }`}
            >
              <Icon className="size-3.5" />
              <span>{name}</span>
              {active && <span className="ml-auto size-1.5 rounded-full bg-[#c8a97e]" />}
            </div>
          ))}
        </div>
      </div>

      {/* Welcome instruction card */}
      <div className="sm:col-span-7 flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181613] p-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#c8a97e]">
            Welcome in
          </span>
          <h4 className="mt-1.5 font-serif text-xl text-[#f2eee6]">
            Your workspace is ready.
          </h4>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#9c9487]">
            Sign in once and navigate every tool from the left menu — no complex setup screens.
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
          <span className="text-[10px] text-[#8fd1ae]">Free forever plan active</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f2eee6] px-3 py-1 text-[10px] font-semibold text-[#12110f]">
            Open Accounts <ArrowRight className="size-3" />
          </span>
        </div>
      </div>
    </div>
  </WindowFrame>
);

/* ── Step 02: Connect Your Social Accounts ── */
export const ConnectAccountsGuideMockup = () => (
  <WindowFrame route="app / accounts" badge="Menu → Accounts">
    <div className="space-y-2.5">
      <div className="flex items-center justify-between pb-1">
        <span className="text-[11px] text-[#b6aea2]">
          Click <strong className="text-[#f2eee6]">Connect Account</strong> to link a profile:
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#c8a97e] px-2.5 py-1 text-[10px] font-semibold text-[#12110f]">
          <Plus className="size-3" /> Connect Account
        </span>
      </div>
      {[
        { name: "Instagram", handle: "@maison.verve", Icon: SiInstagram, tone: "text-[#e59aa5]" },
        { name: "LinkedIn", handle: "Claire Park", Icon: LinkedInGlyph, tone: "text-[#8cb6df]" },
        { name: "Facebook", handle: "Design Forum", Icon: SiFacebook, tone: "text-[#92aef0]" },
        { name: "X / Twitter", handle: "@devonships", Icon: SiX, tone: "text-[#e7e2d9]" },
      ].map(({ name, handle, Icon, tone }) => (
        <div
          key={name}
          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#181613] px-3.5 py-2.5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-white/[0.06]">
              <Icon className={`size-3.5 ${tone}`} />
            </span>
            <div>
              <div className="text-xs font-medium text-[#f2eee6]">{name}</div>
              <div className="text-[10px] text-[#8d8578]">{handle}</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1f332c] border border-[#5ca37d]/25 px-2.5 py-0.5 text-[10px] text-[#8fd1ae]">
            <Check className="size-2.5" /> Connected
          </span>
        </div>
      ))}
    </div>
  </WindowFrame>
);

/* ── Step 03: Generate Content in AI Composer ── */
export const AIComposerGuideMockup = () => (
  <WindowFrame route="app / ai-composer" badge="Menu → AI Composer">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
      <div className="sm:col-span-7 space-y-3">
        <div className="rounded-xl border border-white/[0.08] bg-[#181613] p-3">
          <div className="text-[9.5px] uppercase tracking-wider text-[#8d8578]">
            1. Enter your prompt
          </div>
          <p className="mt-1 text-[11px] text-[#f2eee6]">
            “Launch post for our autumn linen collection in a calm editorial tone.”
          </p>
        </div>

        <div className="flex items-center gap-2">
          {["Professional", "Editorial", "Casual"].map((tone, i) => (
            <span
              key={tone}
              className={`rounded-full border px-2.5 py-1 text-[10px] ${
                i === 1
                  ? "border-[#c8a97e]/50 bg-[#2d251d] text-[#f2eee6]"
                  : "border-white/[0.08] text-[#8d8578]"
              }`}
            >
              {tone}
            </span>
          ))}
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#181613] p-3">
          <div className="flex items-center justify-between text-[9.5px] text-[#d4b483]">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="size-3" />
              2. Generated caption &amp; hashtags
            </span>
            <span className="text-[#8fd1ae]">Ready</span>
          </div>
          <p className="mt-1.5 text-[10.5px] leading-relaxed text-[#c7bfb2]">
            Autumn tailoring in neutral linen. Designed for quiet mornings and long city days. #AutumnEdit #MinimalStyle
          </p>
        </div>
      </div>

      <div className="sm:col-span-5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#181613] flex flex-col">
        <div className="flex items-center justify-between px-3 py-2 text-[9.5px] text-[#9c9487]">
          <span>3. Generated visual</span>
          <ImageIcon className="size-3 text-[#c8a97e]" />
        </div>
        <img
          src={imgFashion}
          alt="Generated visual preview"
          draggable={false}
          className="h-32 sm:flex-1 w-full object-cover object-top"
        />
        <div className="px-3 py-2 text-center text-[10px] font-medium bg-[#c8a97e] text-[#141210]">
          Send to Scheduler →
        </div>
      </div>
    </div>
  </WindowFrame>
);

/* ── Step 04: Schedule or Publish in Scheduler ── */
export const SchedulerGuideMockup = () => (
  <WindowFrame route="app / schedule" badge="Menu → Scheduler">
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[10px] text-[#8d8578]">1. Select targets:</span>
        {[
          { label: "Instagram", Icon: SiInstagram, active: true },
          { label: "LinkedIn", Icon: LinkedInGlyph, active: true },
          { label: "X", Icon: SiX, active: true },
          { label: "Facebook", Icon: SiFacebook, active: true },
        ].map(({ label, Icon, active }) => (
          <span
            key={label}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] ${
              active
                ? "border-[#5ca37d]/40 bg-[#1f332c] text-[#d5efe1]"
                : "border-white/[0.08] text-[#8d8578]"
            }`}
          >
            <Icon className="size-2.5" />
            {label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/[0.08] bg-[#181613] p-3">
          <div className="text-[9.5px] uppercase tracking-wider text-[#8d8578]">
            2. Pick date &amp; time
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-[#f2eee6]">
            <Clock className="size-3.5 text-[#c8a97e]" />
            <span>Oct 18, 2026 · 09:30 AM</span>
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#181613] p-3 flex items-center gap-2.5">
          <img
            src={imgCafe}
            alt="Post attachment"
            draggable={false}
            className="size-10 shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0">
            <div className="truncate text-[11px] font-medium text-[#f2eee6]">
              Sunday Studio Edit
            </div>
            <div className="text-[9.5px] text-[#8fd1ae]">Media attached</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#181613] px-3.5 py-2.5">
        <span className="text-[11px] text-[#c7bfb2]">
          3. Choose <strong className="text-[#f2eee6]">Schedule</strong> or go live now
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f2eee6] px-3.5 py-1.5 text-[10.5px] font-semibold text-[#12110f]">
          <Send className="size-3" />
          Schedule Post
        </span>
      </div>
    </div>
  </WindowFrame>
);

/* ── Step 05: Review & Track in Dashboard ── */
export const DashboardGuideMockup = () => (
  <WindowFrame route="app / dashboard" badge="Menu → Dashboard">
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "Connected", val: "4", note: "All healthy" },
          { label: "Scheduled", val: "12", note: "Next: 09:30" },
          { label: "Published", val: "142", note: "This quarter" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.07] bg-[#181613] p-3"
          >
            <div className="text-[9px] uppercase tracking-wider text-[#8d8578]">
              {item.label}
            </div>
            <div className="mt-1 font-serif text-2xl text-[#f2eee6] tabular-nums">
              {item.val}
            </div>
            <div className="text-[9.5px] text-[#8fd1ae]">{item.note}</div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {[
          { title: "Published post to Instagram & LinkedIn", time: "2m ago", img: imgArchTravel },
          { title: "Queued Sunday Studio Edit for 4 platforms", time: "18m ago", img: imgCafe },
        ].map((row) => (
          <div
            key={row.title}
            className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#181613] px-3 py-2"
          >
            <img
              src={row.img}
              alt=""
              draggable={false}
              className="size-9 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] font-medium text-[#f2eee6]">
                {row.title}
              </div>
              <div className="text-[9.5px] text-[#8d8578]">{row.time}</div>
            </div>
            <CheckCircle2 className="size-4 shrink-0 text-[#5ca37d]" />
          </div>
        ))}
      </div>
    </div>
  </WindowFrame>
);
