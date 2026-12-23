import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";
import { ThemeToggle } from "../../theme";

export default function Navbar() {
    const { user } = { user: false };

    return (
        <nav className="sticky top-0 z-50 px-4 sm:px-6 pt-6">
            <div className="max-w-5xl mx-auto glass-panel rounded-full px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
                <Link to="/" onClick={() => scrollTo(0, 0)} className="flex items-center gap-2.5 group">
                    <img src="/logo.svg" alt="logo" className="size-7" />
                    <span className="text-sm font-medium tracking-tight text-fg/90 group-hover:text-fg transition-colors">Scheduler</span>
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <a href="#features" className="text-xs font-medium text-muted hover:text-fg transition-colors">
                        Features
                    </a>
                    <a href="#how-it-works" className="text-xs font-medium text-muted hover:text-fg transition-colors">
                        How it works
                    </a>
                    <a href="#pricing" className="text-xs font-medium text-muted hover:text-fg transition-colors">
                        Pricing
                    </a>
                </div>

                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    {user ? (
                        <Link to="/dashboard" className="flex items-center gap-2 bg-fg/10 hover:bg-fg/20 border border-fg/5 px-4 py-2 rounded-full text-xs font-medium text-fg transition-all group">
                            Go to Dashboard <ArrowRightIcon className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                    ) : (
                        <>
                            <Link to="/login" className="text-xs font-medium text-muted hover:text-fg transition-colors hidden sm:block">
                                Sign In
                            </Link>
                            <Link to="/login" className="flex items-center gap-2 bg-fg/10 hover:bg-fg/20 border border-fg/5 px-4 py-2 rounded-full text-xs font-medium text-fg transition-all group">
                                Get Started <ArrowRightIcon className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
