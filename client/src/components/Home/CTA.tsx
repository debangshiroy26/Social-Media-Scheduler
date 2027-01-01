import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-transparent text-[#F5F3EE] py-20 md:py-36 font-['DM_Sans',sans-serif]">
      <div className="ed-container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2.5 ed-label text-[#85837E]">
            <span className="size-1.5 rounded-full bg-[#F5F3EE]" aria-hidden="true" />
            <span>Ready to grow?</span>
          </div>

          <h2 className="text-[2rem] sm:text-5xl md:text-[4rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#F5F3EE]">
            Automate your social
            <br />
            <span className="text-[#9C9991]">media today</span>
          </h2>

          <p className="mt-6 text-[#9C9991] max-w-lg mx-auto text-base sm:text-lg leading-relaxed">
            Join thousands of creators and marketers who trust Scheduler to grow their audience on autopilot.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/login"
              className="bg-[#F5F3EE] text-[#171717] px-8 py-4 text-xs font-medium uppercase tracking-[0.14em] hover:opacity-88 transition-opacity inline-flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Get Started Free <ArrowRightIcon className="size-4" />
            </Link>
            <a
              href="#pricing"
              className="text-[#F5F3EE] border border-[#F5F3EE]/25 hover:border-[#F5F3EE] transition-colors px-8 py-4 text-xs font-medium uppercase tracking-[0.14em] inline-flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              View Pricing
            </a>
          </div>

          <p className="mt-6 font-['IBM_Plex_Mono',monospace] text-[10.5px] uppercase tracking-[0.14em] text-[#777570]">
            No credit card required · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
