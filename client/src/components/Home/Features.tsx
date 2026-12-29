import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  BarChart3Icon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  HashIcon,
  Share2Icon,
  SparklesIcon,
  Wand2Icon,
  ZapIcon,
} from "lucide-react";
import LiveUsersCounter from "./LiveUsersNow";

interface BounceCardProps {
  className?: string;
  children: ReactNode;
}

const BounceCard = ({ className = "", children }: BounceCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 0.97, rotate: "-0.8deg" }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group relative min-h-[300px] sm:min-h-[320px] cursor-pointer overflow-hidden rounded-3xl bg-surface border border-line p-7 sm:p-8 shadow-[0_14px_34px_-20px_rgba(23,21,18,0.14)] dark:shadow-[0_22px_48px_-22px_rgba(0,0,0,0.75)] ${className}`}
    >
      {children}
    </motion.div>
  );
};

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
  <div className="relative z-10 text-center flex flex-col items-center">
    <div
      className={`mb-3 inline-flex size-10 items-center justify-center rounded-xl text-[#f5f2ec] ${iconBg}`}
    >
      <Icon className="size-[18px]" />
    </div>
    <h3 className="text-2xl sm:text-[26px] font-serif font-normal tracking-tight text-fg leading-tight">
      {title}
    </h3>
    <p className="mt-1.5 max-w-sm text-xs sm:text-[13px] text-muted leading-relaxed">
      {description}
    </p>
  </div>
);

const DemoPanel = ({
  color,
  children,
}: {
  color: string;
  children: ReactNode;
}) => (
  <div
    className={`absolute bottom-0 left-4 right-4 top-[148px] sm:top-[152px] translate-y-8 rounded-t-2xl border border-white/[0.08] p-4 sm:p-5 text-[#f4f1ea] shadow-xl transition-transform duration-[260ms] ease-out group-hover:translate-y-3 group-hover:rotate-[1.4deg] ${color}`}
  >
    {children}
  </div>
);

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 md:py-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
    >
      {/* Keep Live Users Now counter above heading */}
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
          See how it works
        </motion.a>
      </div>

      {/* Row 1: 4 / 8 */}
      <div className="mb-4 grid grid-cols-12 gap-4">
        {/* AI Composer (matte slate) */}
        <BounceCard className="col-span-12 md:col-span-4">
          <CardHeader
            icon={Wand2Icon}
            title="AI Composer"
            description="Generate on-brand captions and ideas in seconds."
            iconBg="bg-[#23262c]"
          />
          <DemoPanel color="bg-[#23262c]">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.08] px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#d4b483]">
                <SparklesIcon className="size-3" />
                Drafting caption...
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-black/20 p-3 text-left text-xs leading-relaxed text-[#f4f1ea]/90">
                “Autumn drop lands Friday. Minimal form, built for everyday motion.”
              </div>
            </div>
          </DemoPanel>
        </BounceCard>

        {/* Smart Scheduling (matte espresso bronze) */}
        <BounceCard className="col-span-12 md:col-span-8">
          <CardHeader
            icon={CalendarDaysIcon}
            title="Smart Scheduling"
            description="Queue posts across every platform with one calm calendar and automatic peak-time slots."
            iconBg="bg-[#3c2f24]"
          />
          <DemoPanel color="bg-[#3c2f24]">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                { day: "MON · 09:00", label: "Product Teaser", plat: "Instagram" },
                { day: "WED · 12:30", label: "Founder Note", plat: "LinkedIn" },
                { day: "FRI · 18:00", label: "Weekly Thread", plat: "X / Twitter" },
              ].map((item) => (
                <div
                  key={item.day}
                  className="rounded-xl border border-white/[0.08] bg-black/20 p-2.5 sm:p-3 text-left"
                >
                  <div className="text-[9px] sm:text-[10px] font-medium tracking-wider text-[#d4b483]">
                    {item.day}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium leading-snug text-[#f4f1ea]">
                    {item.label}
                  </div>
                  <div className="mt-1.5 inline-block rounded-full border border-white/10 bg-white/[0.08] px-2 py-0.5 text-[9px] text-[#f4f1ea]/80">
                    {item.plat}
                  </div>
                </div>
              ))}
            </div>
          </DemoPanel>
        </BounceCard>
      </div>

      {/* Row 2: 8 / 4 */}
      <div className="mb-4 grid grid-cols-12 gap-4">
        {/* Multi-Platform Publishing (matte forest sage) */}
        <BounceCard className="col-span-12 md:col-span-8">
          <CardHeader
            icon={Share2Icon}
            title="Multi-Platform Publishing"
            description="Connect Instagram, LinkedIn, X, and Facebook — tailor and publish everywhere at once."
            iconBg="bg-[#1f332c]"
          />
          <DemoPanel color="bg-[#1f332c]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { name: "Instagram", status: "Synced" },
                { name: "LinkedIn", status: "Synced" },
                { name: "X / Twitter", status: "Synced" },
                { name: "Facebook", status: "Synced" },
              ].map((p) => (
                <div
                  key={p.name}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-black/20 p-3 text-left"
                >
                  <span className="text-xs sm:text-sm font-medium text-[#f4f1ea]">
                    {p.name}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] text-[#9ec9b2]">
                    <CheckCircle2Icon className="size-3" />
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </DemoPanel>
        </BounceCard>

        {/* Activity Analytics (matte oxblood burgundy) */}
        <BounceCard className="col-span-12 md:col-span-4">
          <CardHeader
            icon={BarChart3Icon}
            title="Activity Analytics"
            description="Track published posts, reach, and growth in one view."
            iconBg="bg-[#3d2124]"
          />
          <DemoPanel color="bg-[#3d2124]">
            <div className="flex h-full flex-col justify-between pb-3">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-3xl tracking-tight text-[#f4f1ea]">
                  +184%
                </span>
                <span className="text-[10px] tracking-wide text-[#e2b8bc]">
                  30-day reach
                </span>
              </div>
              <div className="flex items-end gap-2 h-14 mt-2">
                {[30, 48, 42, 65, 58, 84, 100].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-sm bg-[#e5d5c5]"
                    style={{ height: `${h}%`, opacity: 0.35 + i * 0.1 }}
                  />
                ))}
              </div>
            </div>
          </DemoPanel>
        </BounceCard>
      </div>

      {/* Row 3: 4 / 8 */}
      <div className="grid grid-cols-12 gap-4">
        {/* Instant Publishing (matte midnight navy) */}
        <BounceCard className="col-span-12 md:col-span-4">
          <CardHeader
            icon={ZapIcon}
            title="Instant Publishing"
            description="Go live right now or hit peak engagement hours."
            iconBg="bg-[#1d2838]"
          />
          <DemoPanel color="bg-[#1d2838]">
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/20 px-3 py-2 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#6ab38d]" />
                  Published live
                </span>
                <span className="text-[10px] text-[#b4c4da]">Just now</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/15 px-3 py-2 text-xs font-medium text-[#f4f1ea]/90">
                <span>4 platforms delivered</span>
                <CheckCircle2Icon className="size-3.5 text-[#6ab38d]" />
              </div>
            </div>
          </DemoPanel>
        </BounceCard>

        {/* Hashtag Suggestions (matte warm stone) */}
        <BounceCard className="col-span-12 md:col-span-8">
          <CardHeader
            icon={HashIcon}
            title="Hashtag Suggestions"
            description="Discover high-performing, relevant tags tailored to your audience and niche."
            iconBg="bg-[#2d2926]"
          />
          <DemoPanel color="bg-[#2d2926]">
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {[
                "#ContentStrategy",
                "#SocialMediaTips",
                "#CreatorEconomy",
                "#BrandGrowth",
                "#Storytelling",
                "#BuildInPublic",
                "#DigitalMarketing",
                "#LaunchDay",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-[#f2eee6]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </DemoPanel>
        </BounceCard>
      </div>
    </section>
  );
}
