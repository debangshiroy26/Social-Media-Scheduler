import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, MenuIcon, XIcon } from "lucide-react";
import { ThemeToggle } from "../../theme";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
];

export default function Navbar() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        backgroundColor: "var(--page-canvas, var(--background))",
        borderBottomColor: "var(--page-rule, var(--border))",
        color: "var(--page-ink, var(--text-primary))",
      }}
      className="sticky top-0 z-50 w-full border-b"
    >
      <nav className="ed-container flex h-[64px] sm:h-[72px] items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            scrollTo(0, 0);
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <img src="/logo.svg" alt="logo" className="size-6" />
          <span className="font-['DM_Sans',sans-serif] text-[15px] font-semibold tracking-[-0.025em]">
            Scheduler
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{ color: "var(--page-muted, var(--text-secondary))" }}
              className="text-[12px] uppercase tracking-[0.14em] hover:opacity-70 transition-opacity"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            to={user ? "/dashboard" : "/login"}
            style={{
              backgroundColor: "var(--page-ink, var(--inverse))",
              color: "var(--page-canvas, var(--inverse-text))",
            }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-[11px] sm:text-[12px] font-medium tracking-[0.01em] transition-opacity hover:opacity-85 group whitespace-nowrap"
          >
            {user ? "Dashboard" : "Get Started"}
            <ArrowRightIcon className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            style={{
              borderColor: "var(--page-rule, var(--border))",
              color: "var(--page-ink, var(--text-primary))",
            }}
            className="inline-flex md:hidden size-9 items-center justify-center border transition-opacity hover:opacity-75"
          >
            {menuOpen ? <XIcon className="size-4" /> : <MenuIcon className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer matching Ofici minimal editorial styling */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "var(--page-canvas, var(--background))",
            borderTopColor: "var(--page-rule, var(--border))",
          }}
          className="md:hidden border-t"
        >
          <div className="ed-container py-5 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: "var(--page-ink, var(--text-primary))",
                  borderBottomColor: "var(--page-rule, var(--border))",
                }}
                className="py-3.5 border-b text-[18px] font-normal tracking-[-0.02em] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowRightIcon className="size-4 opacity-50" />
              </a>
            ))}
            <Link
              to={user ? "/dashboard" : "/login"}
              onClick={() => setMenuOpen(false)}
              style={{
                backgroundColor: "var(--page-ink, var(--inverse))",
                color: "var(--page-canvas, var(--inverse-text))",
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 py-3.5 text-[12px] font-medium uppercase tracking-[0.12em]"
            >
              {user ? "Go to Dashboard" : "Get Started"}
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
