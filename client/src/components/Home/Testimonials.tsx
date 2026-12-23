import { StarIcon } from "lucide-react";

const testimonials = [
    {
        name: "Sarah K.",
        role: "Marketing Manager",
        avatar: "S",
        avatarBg: "from-red-400 to-pink-400",
        text: "Scheduler has saved our team 10+ hours a week. The AI composer is genuinely impressive — it writes content that sounds like us.",
    },
    {
        name: "Marcus L.",
        role: "Indie Creator",
        avatar: "M",
        avatarBg: "from-violet-400 to-purple-500",
        text: "I used to dread posting. Now I queue up a whole week of content in 20 minutes. The smart scheduling feature alone is worth it.",
    },
    {
        name: "Priya D.",
        role: "Startup Founder",
        avatar: "P",
        avatarBg: "from-sky-400 to-blue-500",
        text: "Finally a scheduler that's beautiful AND powerful. The clean dashboard makes it easy to see exactly what's going out and when.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 md:py-32 bg-surface-highlight border-y border-fg/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <div className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-widest">
                        <StarIcon className="size-3 " />
                        Testimonials
                    </div>
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight text-fg">
                        Loved by <span className="font-serif italic text-fg/50">creators &amp; teams</span>
                    </h2>
                    <p className="mt-5 text-muted max-w-md mx-auto">Join thousands of people who automate their social media with Scheduler.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-surface rounded-3xl border border-fg/5 card-hover p-8 transition-all flex flex-col gap-6">
                            <p className="text-fg/80 text-sm leading-relaxed flex-1">"{t.text}"</p>
                            <div className="flex items-center gap-3 pt-6 border-t border-fg/10">
                                <div className={`size-10 rounded-full bg-linear-to-br ${t.avatarBg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>{t.avatar}</div>
                                <div>
                                    <div className="text-sm font-medium text-fg">{t.name}</div>
                                    <div className="text-xs text-muted">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
