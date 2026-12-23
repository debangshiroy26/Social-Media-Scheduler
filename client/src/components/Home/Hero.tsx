import { Link } from "react-router-dom";
import { ArrowRightIcon, DotIcon } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative">
            <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-12 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-fg/10 bg-fg/5 mb-8 animate-reveal">
                    <span className="flex size-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                        <span className="relative inline-flex rounded-full size-2 bg-success" />
                    </span>
                    <span className="text-[10px] uppercase tracking-widest font-medium text-fg/70">AI-Powered Social Media Automation</span>
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter text-fg leading-[0.9] max-w-4xl mx-auto animate-reveal [animation-delay:100ms]">
                    Schedule smarter.
                    <br />
                    <span className="font-serif italic text-fg/50">Grow faster.</span>
                </h1>

                {/* Subheadline */}
                <p className="mt-8 text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-reveal [animation-delay:200ms]">Scheduler lets you create, schedule, and auto-engage across all your social platforms — powered by AI that writes your captions and replies for you.</p>

                {/* CTAs */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal [animation-delay:300ms]">
                    <Link to="/login" className="bg-inverse text-inverse-fg px-8 py-3.5 rounded-full text-sm font-semibold hover:opacity-85 transition-all inline-flex items-center gap-2 w-full sm:w-auto justify-center">
                        Start for free <ArrowRightIcon className="size-4" />
                    </Link>
                    <a href="#how-it-works" className="px-8 py-3.5 rounded-full text-sm font-medium text-fg/70 hover:text-fg border border-fg/10 hover:border-fg/20 hover:bg-fg/5 transition-all inline-flex items-center gap-2 w-full sm:w-auto justify-center">
                        See how it works
                    </a>
                </div>

                <p className="mt-5 text-xs text-muted animate-reveal [animation-delay:300ms]">No credit card required · Free forever plan available</p>
            </div>

            {/* Dashboard mockup */}
            <div className="relative max-w-5xl mx-auto px-6 md:px-12 pb-0 mt-8 animate-reveal [animation-delay:400ms]">
                {/* Glow behind mockup */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-accent/20 blur-[100px] rounded-full pointer-events-none" />

                <div className="relative rounded-t-3xl overflow-hidden border border-fg/10 border-b-0 shadow-2xl ring-1 ring-fg/5">
                    {/* Browser chrome */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-surface-highlight border-b border-fg/5">
                        <div className="size-3 rounded-full bg-red-400" />
                        <div className="size-3 rounded-full bg-amber-400" />
                        <div className="size-3 rounded-full bg-emerald-400" />
                        <div className="flex-1 mx-4 rounded-full h-5 max-w-xs bg-fg/5" />
                    </div>

                    {/* Mock content */}
                    <div className="p-6 bg-surface">
                        {/* Stat row */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                            {[
                                { val: "12", label: "Scheduled" },
                                { val: "48", label: "Published" },
                                { val: "4", label: "Accounts" },
                                { val: "3", label: "AI Rules" },
                            ].map((s) => (
                                <div key={s.label} className="rounded-2xl p-4 bg-surface-highlight border border-fg/5">
                                    <div className="text-2xl font-semibold text-fg tabular-nums">{s.val}</div>
                                    <div className="text-[10px] uppercase tracking-wider text-muted mt-1">{s.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Activity list */}
                        <div className="rounded-2xl p-4 space-y-3 bg-surface-highlight border border-fg/5">
                            <div className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-3">Recent Activity</div>
                            {[
                                { text: "Post published to LinkedIn & Twitter", time: "2m ago" },
                                { text: "AI replied to 3 comments", time: "15m ago" },
                                { text: "New post scheduled for tomorrow 9am", time: "1h ago" },
                            ].map((item) => (
                                <div key={item.text} className="flex items-center gap-3">
                                    <DotIcon className="size-5 text-success" />
                                    <span className="text-sm text-fg/80 flex-1">{item.text}</span>
                                    <span className="text-xs text-muted shrink-0">{item.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
