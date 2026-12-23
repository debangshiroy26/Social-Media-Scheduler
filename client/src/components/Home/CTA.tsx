import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 md:py-32 border-t border-fg/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="relative rounded-[2rem] overflow-hidden p-14 sm:p-20 text-center bg-surface border border-fg/10">
                    {/* Glow blobs */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-linear-to-b from-glow to-transparent pointer-events-none" />
                    <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

                    <div className="relative">
                        <div className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-widest">Ready to grow?</div>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tighter leading-tight text-fg">
                            Automate your social
                            <br />
                            <span className="font-serif italic text-accent">media today</span>
                        </h2>
                        <p className="mt-6 text-muted max-w-lg mx-auto text-lg">Join thousands of creators and marketers who trust Scheduler to grow their audience on autopilot.</p>

                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/login" className="bg-inverse text-inverse-fg rounded-full font-bold hover:scale-105 transition-transform inline-flex items-center gap-2 text-[15px] px-8 py-4 w-full sm:w-auto justify-center">
                                Get Started Free <ArrowRightIcon className="size-4" />
                            </Link>
                            <a href="#pricing" className="text-fg border border-fg/10 hover:bg-fg/5 transition-colors rounded-full font-medium inline-flex items-center gap-2 text-[15px] px-8 py-4 w-full sm:w-auto justify-center">
                                View Pricing
                            </a>
                        </div>

                        <p className="mt-6 text-xs text-muted">No credit card required · Cancel anytime</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
