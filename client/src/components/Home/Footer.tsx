import { Link } from "react-router-dom";

const footerLinks = {
    Product: ["Features", "How it works", "Pricing", "Changelog"],
    Company: ["About", "Blog", "Careers", "Press"],
    Legal: ["Privacy", "Terms", "Security", "Cookies"],
};

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-surface border-t border-fg/5">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-linear-to-b from-glow to-transparent pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link to="/" onClick={() => scrollTo(0, 0)} className="inline-flex items-center gap-2.5 mb-5">
                            <img src="/logo.svg" alt="logo" className="size-6" />
                            <span className="font-medium tracking-tight text-fg">Scheduler</span>
                        </Link>
                        <p className="text-sm text-muted leading-relaxed max-w-xs">The AI-powered social media scheduler that helps creators and teams grow faster with less effort.</p>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-fg font-medium mb-4">{category}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-sm text-muted hover:text-fg transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-fg/5 text-xs text-muted">
                    <p>© {new Date().getFullYear()} Scheduler. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-fg transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="hover:text-fg transition-colors">
                            Terms of Service
                        </a>
                        <Link to="/login" className="hover:text-fg transition-colors">
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
