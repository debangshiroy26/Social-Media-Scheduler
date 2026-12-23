import { CheckIcon, CircleCheckBigIcon } from "lucide-react";
import { Link } from "react-router-dom";

const pricingPlans = [
    {
        name: "Starter",
        price: "Free",
        period: "",
        description: "Perfect for creators just getting started with social media automation.",
        features: ["2 social accounts", "10 scheduled posts/month", "AI content (5 credits/mo)", "Basic dashboard"],
        cta: "Get Started Free",
        highlight: false,
    },
    {
        name: "Pro",
        price: "$29",
        period: "/month",
        description: "Everything you need to grow and automate your social presence.",
        features: ["Unlimited accounts", "Unlimited scheduling", "AI content (200 credits/mo)", "Priority support"],
        cta: "Start 14-day Free Trial",
        highlight: true,
    },
    {
        name: "Agency",
        price: "$79",
        period: "/month",
        description: "For teams and agencies managing multiple brands at scale.",
        features: ["Everything in Pro", "5 team members", "Unlimited AI credits", "Custom AI personas", "Dedicated support"],
        cta: "Contact Sales",
        highlight: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <div className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-widest">
                        <CircleCheckBigIcon className="size-3" />
                        Simple pricing
                    </div>
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight text-fg">
                        Plans for every stage
                        <br />
                        <span className="font-serif italic text-fg/50">of growth</span>
                    </h2>
                    <p className="mt-5 text-muted max-w-md mx-auto">Start free, upgrade when you're ready. Cancel anytime — no hidden fees.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                    {pricingPlans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`rounded-3xl border p-8 flex flex-col gap-6 relative overflow-hidden ${plan.highlight ? "border-fg/10 bg-linear-to-b from-fg/5 to-background shadow-2xl" : "border-fg/5 bg-surface card-hover transition-all"}`}
                        >
                            {plan.highlight && <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent to-transparent" />}
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-sm font-medium ${plan.highlight ? "text-fg" : "text-muted"}`}>{plan.name}</span>
                                    {plan.highlight && <span className="text-[10px] bg-inverse text-inverse-fg px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Most Popular</span>}
                                </div>
                                <div className="flex items-end gap-1">
                                    <span className="text-4xl font-medium tracking-tight text-fg">{plan.price}</span>
                                    <span className="text-sm mb-1.5 text-muted">{plan.period}</span>
                                </div>
                                <p className="text-sm mt-2 leading-relaxed text-muted">{plan.description}</p>
                            </div>

                            <ul className="space-y-3">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-center gap-3 text-sm">
                                        <div className={`size-4 rounded-full flex items-center justify-center shrink-0 ${plan.highlight ? "bg-accent/20" : "bg-fg/10"}`}>
                                            <CheckIcon className={`size-2.5 ${plan.highlight ? "text-accent" : "text-fg/60"}`} />
                                        </div>
                                        <span className={plan.highlight ? "text-fg" : "text-fg/70"}>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                to="/#"
                                className={`mt-auto text-center font-semibold text-sm px-6 py-3.5 rounded-full transition-all ${plan.highlight ? "bg-inverse text-inverse-fg hover:opacity-85" : "text-fg border border-fg/10 hover:border-fg/20 hover:bg-fg/5"}`}
                            >
                                {plan.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
