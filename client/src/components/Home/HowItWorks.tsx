import { ArrowRightIcon, CheckCircleIcon } from "lucide-react";

const steps = [
    { step: "01", title: "Connect Your Accounts", description: "Link your social profiles in seconds. We support Twitter, LinkedIn, Facebook, and Instagram." },
    { step: "02", title: "Create or Generate Content", description: "Write your own post or let our AI craft a caption and image based on your prompt." },
    { step: "03", title: "Schedule & Publish", description: "Pick a time, select your platforms, and hit schedule. We handle publishing automatically." },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 md:py-32 border-t border-fg/5">
            <div className="max-w-4xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <div className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-widest">
                        <CheckCircleIcon className="size-3" />
                        Simple setup
                    </div>
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight text-fg">
                        Up and running in <span className="font-serif italic text-fg/50">minutes</span>
                    </h2>
                    <p className="mt-5 text-muted max-w-lg mx-auto leading-relaxed">No complicated onboarding, no steep learning curve. Just connect, create, and grow.</p>
                </div>

                <div className="space-y-4">
                    {steps.map((s, i) => (
                        <div key={s.step} className="flex gap-6 items-start p-6 rounded-3xl bg-surface border border-fg/5 card-hover transition-all">
                            <div className="shrink-0 size-12 rounded-xl bg-fg/5 border border-fg/10 flex items-center justify-center">
                                <span className="text-sm font-medium text-fg">{s.step}</span>
                            </div>
                            <div className="pt-1">
                                <h3 className="text-lg font-medium text-fg mb-1">{s.title}</h3>
                                <p className="text-muted text-sm leading-relaxed">{s.description}</p>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="hidden sm:block ml-auto shrink-0 self-center">
                                    <ArrowRightIcon className="size-4 text-fg/20" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
