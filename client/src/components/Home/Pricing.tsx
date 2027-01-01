import { CheckIcon } from "lucide-react";
import { Link } from "react-router-dom";

const pricingPlans = [
  {
    num: "01",
    name: "Starter",
    price: "Free",
    period: "",
    description:
      "Perfect for creators just getting started with social media automation.",
    features: [
      "2 social accounts",
      "10 scheduled posts/month",
      "AI content (5 credits/mo)",
      "Basic dashboard",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    num: "02",
    name: "Pro",
    price: "$29",
    period: "/month",
    description:
      "Everything you need to grow and automate your social presence.",
    features: [
      "Unlimited accounts",
      "Unlimited scheduling",
      "AI content (200 credits/mo)",
      "Priority support",
    ],
    cta: "Start 14-day Free Trial",
    highlight: true,
  },
  {
    num: "03",
    name: "Agency",
    price: "$79",
    period: "/month",
    description: "For teams and agencies managing multiple brands at scale.",
    features: [
      "Everything in Pro",
      "5 team members",
      "Unlimited AI credits",
      "Custom AI personas",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-transparent text-[#171717] py-20 md:py-32 font-['DM_Sans',sans-serif]"
    >
      <div className="ed-container">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end border-b border-[#D8D6CF] pb-12 mb-12 md:mb-16">
          <div className="md:col-span-7">
            <div className="mb-5 flex items-center gap-2.5 ed-label text-[#85837E]">
              <span className="size-1.5 rounded-full bg-[#171717]" aria-hidden="true" />
              <span>Simple pricing</span>
            </div>
            <h2 className="text-[2rem] sm:text-5xl lg:text-[3.75rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#171717]">
              Plans for every stage
              <br />
              <span className="text-[#85837E]">of growth</span>
            </h2>
          </div>
          <p className="md:col-span-5 md:justify-self-end max-w-sm text-[15px] leading-relaxed text-[#85837E]">
            Start free, upgrade when you&apos;re ready. Cancel anytime — no hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-[#D8D6CF] divide-y md:divide-y-0 md:divide-x divide-[#D8D6CF] bg-white">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                plan.highlight ? "bg-[#171717] text-[#F5F3EE]" : "bg-white text-[#171717]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-6 border-b border-current/12">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.14em] ${
                        plan.highlight ? "text-[#9C9991]" : "text-[#85837E]"
                      }`}
                    >
                      {plan.num}
                    </span>
                    <span className="text-sm font-medium tracking-[-0.01em]">
                      {plan.name}
                    </span>
                  </div>
                  {plan.highlight && (
                    <span className="font-['IBM_Plex_Mono',monospace] text-[9.5px] uppercase tracking-[0.16em] text-[#F5F3EE] border border-[#F5F3EE]/30 px-2 py-0.5">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-8 flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-normal tracking-[-0.04em] tabular-nums">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`text-sm ${
                        plan.highlight ? "text-[#9C9991]" : "text-[#85837E]"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    plan.highlight ? "text-[#B8B5AE]" : "text-[#85837E]"
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-8 space-y-3 border-t border-current/12 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <CheckIcon
                        className={`size-3.5 shrink-0 ${
                          plan.highlight ? "text-[#F5F3EE]" : "text-[#171717]"
                        }`}
                      />
                      <span
                        className={
                          plan.highlight ? "text-[#E6E3DC]" : "text-[#3A3935]"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/#"
                className={`mt-10 block w-full py-3.5 text-center text-xs font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-82 ${
                  plan.highlight
                    ? "bg-[#F5F3EE] text-[#171717]"
                    : "border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F5F3EE]"
                }`}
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
