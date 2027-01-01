import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";
import { ThemeToggle } from "../../theme";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header
      style={{
        backgroundColor: "var(--page-canvas, var(--background))",
        borderBottomColor: "var(--page-rule, var(--border))",
        color: "var(--page-ink, var(--text-primary))",
      }}
      className="sticky top-0 z-50 w-full border-b"
    >
      <nav className="ed-container flex h-[72px] items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => scrollTo(0, 0)}
          className="flex items-center gap-2.5 group"
        >
          <img src="/logo.svg" alt="logo" className="size-6" />
          <span className="font-['DM_Sans',sans-serif] text-[15px] font-medium tracking-[-0.02em]">
            Scheduler
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-9">
          <a
            href="#features"
            style={{ color: "var(--page-muted, var(--text-secondary))" }}
            className="text-[12px] uppercase tracking-[0.14em] hover:opacity-70 transition-opacity"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            style={{ color: "var(--page-muted, var(--text-secondary))" }}
            className="text-[12px] uppercase tracking-[0.14em] hover:opacity-70 transition-opacity"
          >
            How it works
          </a>
          <a
            href="#pricing"
            style={{ color: "var(--page-muted, var(--text-secondary))" }}
            className="text-[12px] uppercase tracking-[0.14em] hover:opacity-70 transition-opacity"
          >
            Pricing
          </a>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <Link
              to="/dashboard"
              style={{
                backgroundColor: "var(--page-ink, var(--inverse))",
                color: "var(--page-canvas, var(--inverse-text))",
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-medium tracking-[0.02em] transition-opacity hover:opacity-85 group"
            >
              Go to Dashboard{" "}
              <ArrowRightIcon className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          ) : (
            <Link
              to="/login"
              style={{
                backgroundColor: "var(--page-ink, var(--inverse))",
                color: "var(--page-canvas, var(--inverse-text))",
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-medium tracking-[0.02em] transition-opacity hover:opacity-85 group"
            >
              Get Started{" "}
              <ArrowRightIcon className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
