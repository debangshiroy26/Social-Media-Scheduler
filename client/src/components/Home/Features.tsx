import { CalendarDaysIcon, Wand2Icon, Share2Icon, ZapIcon, BarChart3Icon, HashIcon } from "lucide-react";

const features = [
    {
        icon: CalendarDaysIcon,
        title: "Smart Scheduling",
        description: "Queue posts across all platforms with a single click. Set it once and let us handle the rest.",
        span: "md:col-span-2",
    },
    {
        icon: Wand2Icon,
        title: "AI Content Generator",
        description: "Generate on-brand captions and stunning images with our built-in AI. Never stare at a blank page again.",
        span: "",
    },

    {
        icon: BarChart3Icon,
        title: "Activity Dashboard",
        description: "Get a bird's eye view of all published posts, scheduled content, and engagement activity in one place.",
        span: "",
    },
    {
        icon: Share2Icon,
        title: "Multi-Platform",
        description: "Connect Twitter, LinkedIn, Facebook, and Instagram. Post everywhere from one unified workspace.",
        span: "md:col-span-2",
    },
    {
        icon: ZapIcon,
        title: "Instant Publishing",
        description: "Need to go live now? Publish immediately or schedule for peak engagement times with full timezone support.",
        span: "md:col-span-2",
    },
    {
        icon: HashIcon,
        title: "Hashtag Suggestions",
        description: "Get AI-powered hashtag suggestions to reach a wider audience.",
        span: "",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="mb-16 text-center">
                <div className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-widest">
                    <ZapIcon className="size-3" />
                    Everything you need
                </div>
                <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight text-fg">
                    Automate your entire
                    <br />
                    <span className="font-serif italic text-fg/50">social media workflow</span>
                </h2>
                <p className="mt-5 text-muted max-w-xl mx-auto leading-relaxed">From content creation to scheduling — Scheduler handles it all so you can focus on what matters most.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
                {features.map((f) => (
                    <div key={f.title} className={`relative group overflow-hidden rounded-3xl bg-surface border border-fg/5 card-hover transition-all duration-300 ${f.span}`}>
                        <div className="absolute inset-0 bg-linear-to-br from-fg/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="p-8 h-full flex flex-col justify-between relative z-10">
                            <div className="size-12 rounded-xl bg-fg/5 border border-fg/10 flex items-center justify-center text-fg">
                                <f.icon className="size-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-medium text-fg mb-2">{f.title}</h3>
                                <p className="text-sm text-muted leading-relaxed max-w-md">{f.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
