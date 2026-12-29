import { Link } from "react-router-dom";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import FathomSocialGallery from "./FathomSocialGallery";

export default function Hero() {
    return (
        <section className="relative -mt-[82px] pt-[82px] min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#f6f5f1] dark:bg-background">
            {/* Reference-style continuous kinetic editorial collage */}
            <FathomSocialGallery />

            {/* Fixed central serif title (mirrors reference editorial centerpiece) */}
            <div className="relative z-20 px-6 text-center pointer-events-none select-none">
                <h1 className="font-serif uppercase text-[clamp(2.85rem,7.2vw,6.2rem)] font-normal tracking-[0.04em] text-[#141413] dark:text-[#f5f4f0] leading-[0.92] drop-shadow-[0_1px_18px_rgba(246,245,241,0.72)] dark:drop-shadow-[0_2px_28px_rgba(0,0,0,0.85)]">
                    <span className="block">Your Content</span>
                    <span className="block">Universe</span>
                </h1>
                <p className="mt-4 text-xs sm:text-sm md:text-[15px] tracking-[0.04em] text-[#141413]/75 dark:text-[#f5f4f0]/75 drop-shadow-[0_1px_12px_rgba(246,245,241,0.8)] dark:drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)]">
                    One workspace. Every platform. Effortless publishing.
                </p>
            </div>

            {/* Quiet minimal caption & CTAs tucked cleanly near bottom safe zone */}
            <div className="absolute inset-x-0 bottom-8 sm:bottom-10 z-30 flex flex-col items-center gap-3 px-6 text-center">
                <p className="text-xs sm:text-[13px] tracking-[0.03em] text-fg/75 drop-shadow-[0_1px_12px_rgba(246,245,241,0.8)] dark:drop-shadow-[0_1px_14px_rgba(0,0,0,0.85)]">
                    Create, schedule, and publish social content from one calm workspace.
                </p>
                <div className="flex items-center gap-3">
                    <Link
                        to="/login"
                        className="bg-inverse text-inverse-fg px-6 py-2.5 rounded-full text-xs font-medium tracking-wide hover:opacity-88 transition-opacity inline-flex items-center gap-1.5"
                    >
                        Get Started <ArrowRightIcon className="size-3.5" />
                    </Link>
                    <a
                        href="#features"
                        className="px-6 py-2.5 rounded-full text-xs font-medium tracking-wide text-fg/85 hover:text-fg bg-background/75 border border-fg/15 hover:border-fg/35 transition-colors"
                    >
                        Explore Features
                    </a>
                </div>
                <a
                    href="#features"
                    aria-label="Scroll to features"
                    className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-muted hover:text-fg transition-colors"
                >
                    <ArrowDownIcon className="size-3" />
                </a>
            </div>
        </section>
    );
}
