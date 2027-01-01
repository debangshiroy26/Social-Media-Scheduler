import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
];

const LEAD_TRANSITION = "0.5s cubic-bezier(0.3, 1.45, 0.45, 1)";
const TRAIL_TRANSITION = "0.55s cubic-bezier(0.65, 0, 0.25, 1) 0.06s";

/**
 * Floating editorial pill navbar reproducing Ofici Studio's `.h3-menu`:
 * - White rounded pill with hairline shadow
 * - Glides smoothly from bottom-center of hero up to top-center as you scroll
 *   using velocity-damped spring physics + subtle liquid stretch
 * - Elastic dual-edge sliding black pill blob behind active/hovered link or CTA
 * - Two-bar morphing hamburger + direction-aware mobile sheet (opens up when
 *   near bottom, down when pinned near top)
 */
export default function Navbar() {
  const { user } = useAuth();
  const ctaIndex = NAV_LINKS.length;
  const ctaLabel = user ? "Go to Dashboard" : "Get Started";
  const ctaTo = user ? "/dashboard" : "/login";

  const [isTop, setIsTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(ctaIndex);

  const navRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLElement | null)[]>([]);
  const prevBoundsRef = useRef<{ l: number; r: number } | null>(null);
  const squashTimerRef = useRef<number>(0);

  // Move elastic sliding black pill behind item `idx`
  const moveBlob = useCallback((idx: number, animate: boolean) => {
    const target = linkRefs.current[idx];
    const blob = blobRef.current;
    if (!target || !blob || !blob.parentElement) return;

    const left = target.offsetLeft;
    const right = left + target.offsetWidth;
    const prev = prevBoundsRef.current;

    if (animate && prev) {
      if (left > prev.l) {
        blob.style.transition = `left ${TRAIL_TRANSITION}, right ${LEAD_TRANSITION}, transform 0.45s cubic-bezier(0.3, 1.4, 0.5, 1)`;
      } else if (left < prev.l) {
        blob.style.transition = `left ${LEAD_TRANSITION}, right ${TRAIL_TRANSITION}, transform 0.45s cubic-bezier(0.3, 1.4, 0.5, 1)`;
      }
    } else {
      blob.style.transition = "none";
    }

    const parentWidth = blob.parentElement.clientWidth;
    blob.style.left = `${left}px`;
    blob.style.right = `${parentWidth - right}px`;

    if (animate && prev && left !== prev.l) {
      blob.style.transform = "scaleY(0.84)";
      window.clearTimeout(squashTimerRef.current);
      squashTimerRef.current = window.setTimeout(() => {
        if (blobRef.current) blobRef.current.style.transform = "scaleY(1)";
      }, 260);
    }

    prevBoundsRef.current = { l: left, r: right };
  }, []);

  // Initialize blob on CTA after mount, fonts ready, and resize
  useLayoutEffect(() => {
    moveBlob(ctaIndex, false);
    const onResize = () => moveBlob(ctaIndex, false);
    document.fonts?.ready.then(onResize).catch(() => {});
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(squashTimerRef.current);
    };
  }, [ctaIndex, moveBlob]);

  const handleEnter = (idx: number) => {
    setActiveIndex(idx);
    moveBlob(idx, true);
  };

  // Smooth bottom-to-top scroll glide + velocity-damped stretch (exact Ofici formula)
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const anchorEl =
      document.getElementById("how-it-works") ||
      document.getElementById("features");

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let pos = Number.NaN;
    let vel = 0;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const pad = window.innerWidth < 900 ? 12 : 20;
      const navH = navEl.offsetHeight;
      const maxPos = Math.max(0, vh - 2 * pad - navH);

      const targetPos = anchorEl
        ? Math.min(
            maxPos,
            Math.max(0, anchorEl.getBoundingClientRect().top - pad - navH - 28),
          )
        : 0;

      setIsTop((prev) => {
        const next = targetPos < maxPos / 2;
        return prev === next ? prev : next;
      });

      if (Number.isNaN(pos) || prefersReduced) {
        pos = targetPos;
        vel = 0;
      } else {
        vel = (vel + (targetPos - pos) * 0.16) * 0.72;
        pos += vel;
      }

      const stretch = prefersReduced ? 0 : Math.min(0.06, Math.abs(vel) / 900);
      navEl.style.transform = `translate(-50%, ${pos.toFixed(2)}px) scale(${(1 - stretch).toFixed(4)}, ${(1 + 1.6 * stretch).toFixed(4)})`;

      if (Math.abs(targetPos - pos) > 0.3 || Math.abs(vel) > 0.3) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close mobile sheet on Escape, outside click, or resize to desktop
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => {
      if (mq.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      style={{
        boxShadow:
          "0 0 0 1px rgba(0, 0, 0, 0.07), 0 6px 20px -6px rgba(0, 0, 0, 0.14)",
      }}
      className="fixed left-1/2 top-[12px] md:top-[20px] z-[60] flex items-center gap-3 md:gap-3.5 rounded-full bg-white py-[5px] pl-[18px] pr-[5px] md:pl-[22px] whitespace-nowrap isolate font-['DM_Sans',sans-serif] antialiased"
    >
      {/* Preserved brand lockup */}
      <Link
        to="/"
        onClick={() => {
          setMenuOpen(false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="flex items-center gap-2 text-[#171717] mr-1 shrink-0"
      >
        <img src="/logo.svg" alt="Scheduler logo" className="size-4.5" />
        <span className="text-[13.5px] font-semibold tracking-[-0.025em]">
          Scheduler
        </span>
      </Link>

      {/* Mobile two-bar morphing toggle */}
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-sheet"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
        className="flex md:hidden size-10 items-center justify-center rounded-full text-[#2a2a2a] cursor-pointer"
      >
        <span className="relative block h-[7px] w-[18px]" aria-hidden="true">
          <span
            className="absolute left-0 block h-[1px] w-full bg-current transition-[transform,top] duration-[400ms] ease-[cubic-bezier(0.22,0.8,0.2,1)]"
            style={{
              top: menuOpen ? "3px" : "0px",
              transform: menuOpen ? "rotate(45deg)" : "none",
            }}
          />
          <span
            className="absolute left-0 block h-[1px] w-full bg-current transition-[transform,top] duration-[400ms] ease-[cubic-bezier(0.22,0.8,0.2,1)]"
            style={{
              top: menuOpen ? "3px" : "6px",
              transform: menuOpen ? "rotate(-45deg)" : "none",
            }}
          />
        </span>
      </button>

      {/* Desktop links + CTA with magnetic sliding black pill */}
      <div
        ref={itemsRef}
        onPointerLeave={() => handleEnter(ctaIndex)}
        className="relative flex items-center"
      >
        <span
          ref={blobRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-0 rounded-full bg-[#171717] origin-center will-change-[left,right,transform]"
        />

        {NAV_LINKS.map((item, idx) => (
          <a
            key={item.href}
            ref={(el) => {
              linkRefs.current[idx] = el;
            }}
            href={item.href}
            onPointerEnter={() => handleEnter(idx)}
            onFocus={() => handleEnter(idx)}
            onBlur={() => handleEnter(ctaIndex)}
            className={`relative z-10 hidden md:flex h-[40px] items-center rounded-full px-[14px] text-[12.5px] font-normal tracking-[-0.01em] transition-colors duration-300 delay-[80ms] ${
              activeIndex === idx ? "text-white" : "text-[#2a2a2a]"
            }`}
          >
            {item.label}
          </a>
        ))}

        <Link
          ref={(el) => {
            linkRefs.current[ctaIndex] = el;
          }}
          to={ctaTo}
          onPointerEnter={() => handleEnter(ctaIndex)}
          onFocus={() => handleEnter(ctaIndex)}
          className={`relative z-10 flex h-[40px] items-center rounded-full px-[16px] md:px-[18px] md:ml-1 text-[12.5px] font-medium tracking-[-0.01em] transition-colors duration-300 delay-[80ms] ${
            activeIndex === ctaIndex ? "text-white" : "text-[#2a2a2a]"
          }`}
        >
          {ctaLabel}
        </Link>
      </div>

      {/* Direction-aware mobile dropdown/dropup sheet (opens upward near bottom, downward near top) */}
      <div
        id="mobile-nav-sheet"
        aria-hidden={!menuOpen}
        style={{
          boxShadow:
            "0 0 0 1px rgba(0, 0, 0, 0.07), 0 18px 40px -12px rgba(0, 0, 0, 0.22)",
          transformOrigin: isTop ? "50% 0" : "50% 100%",
          transform: menuOpen
            ? "translate(-50%, 0) scale(1)"
            : isTop
              ? "translate(-50%, -12px) scale(0.98)"
              : "translate(-50%, 12px) scale(0.98)",
        }}
        className={`md:hidden absolute left-1/2 w-[calc(100vw-24px)] max-w-[420px] rounded-[14px] bg-white px-5 pt-2 pb-5 whitespace-normal transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] ${
          isTop ? "top-[calc(100%+8px)] bottom-auto" : "bottom-[calc(100%+8px)] top-auto"
        } ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <ol className="list-none p-0 m-0">
          {NAV_LINKS.map((item, idx) => (
            <li
              key={item.href}
              className={idx > 0 ? "border-t border-[#171717]/10" : ""}
            >
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-3.5 py-4 text-[26px] font-normal tracking-[-0.025em] leading-[1.1] text-[#171717]"
              >
                <span className="font-['IBM_Plex_Mono',monospace] text-[11px] tracking-[0.06em] text-[#E13D2C]">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
                <span className="ml-auto text-[18px] text-[#85837E]" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
