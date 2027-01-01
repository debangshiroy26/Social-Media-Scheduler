import { Link } from "react-router-dom";

const footerLinks = {
  Product: ["Features", "How it works", "Pricing", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy", "Terms", "Security", "Cookies"],
};

export default function Footer() {
  return (
    <footer className="bg-transparent text-[#171717] font-['DM_Sans',sans-serif]">
      <div className="ed-container pt-20 pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12 mb-14 sm:mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <Link
              to="/"
              onClick={() => scrollTo(0, 0)}
              className="inline-flex items-center gap-2.5 mb-5"
            >
              <img src="/logo.svg" alt="logo" className="size-6" />
              <span className="font-medium tracking-[-0.02em] text-[#171717]">
                Scheduler
              </span>
            </Link>
            <p className="text-sm text-[#85837E] leading-relaxed max-w-xs">
              The AI-powered social media scheduler that helps creators and teams grow faster with less effort.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="ed-label text-[#85837E] mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#3A3935] hover:text-[#171717] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#D8D6CF] text-xs text-[#85837E]">
          <p>© {new Date().getFullYear()} Scheduler. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#171717] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#171717] transition-colors">
              Terms of Service
            </a>
            <Link to="/login" className="hover:text-[#171717] transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
