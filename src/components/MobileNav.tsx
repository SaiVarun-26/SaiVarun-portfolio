import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, profile } from "@/config/portfolio";
import { spring } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

type MobileNavProps = {
  activeId: string;
  onNavigate: (id: string) => void;
  /** Gate the mount until the intro has finished. No entrance animation. */
  show: boolean;
};

// The bar is the mobile equivalent of the docked side navigation.
// "Home" is the logo, so the menu lists the sections only.
const menuItems = navItems.filter((item) => item.id !== "hero");

/**
 * Mobile chrome: a fixed top bar (logo · Resume · menu) that replaces the
 * left-hand navigation below `md`.
 *
 * The menu is a quiet panel that drops out from under the bar — 6px of
 * travel, a slight fade, one restrained spring. It is not a full-screen
 * overlay, it never staggers its rows, and the page behind it stays
 * visible. It closes on selection, on Escape, on an outside press, on
 * scroll, and as soon as the desktop layout takes over.
 */
export function MobileNav({ activeId, onNavigate, show }: MobileNavProps) {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close();
    };
    // The desktop nav is the source of truth above `md`.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => {
      if (desktop.matches) close();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", close, { passive: true });
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", close);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  if (!show) return null;

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 md:hidden"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="relative border-b border-white/[0.08] bg-black/60 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between pl-5 pr-4">
          <button
            type="button"
            onClick={() => go("hero")}
            aria-label={`${profile.fullName} — back to top`}
            className="flex h-11 touch-manipulation items-center text-[17px] font-semibold tracking-[0.02em] text-foreground outline-none"
          >
            {profile.shortName}
          </button>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 touch-manipulation items-center rounded-full border border-white/[0.16] px-4 text-[13px] font-medium tracking-[0.01em] text-foreground outline-none active:scale-[0.98] transition-transform duration-150"
            >
              Resume
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close section menu" : "Open section menu"}
              className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-white/[0.12] text-foreground outline-none transition-transform duration-150 active:scale-[0.96]"
            >
              <span className="relative block h-[10px] w-[18px]">
                <motion.span
                  className="absolute left-0 top-0 block h-px w-full bg-foreground"
                  initial={false}
                  animate={open ? { y: 4, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={reduced ? { duration: 0 } : spring.micro}
                />
                <motion.span
                  className="absolute left-0 top-[8px] block h-px w-full bg-foreground"
                  initial={false}
                  animate={open ? { y: -4, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={reduced ? { duration: 0 } : spring.micro}
                />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              key="mobile-menu"
              id="mobile-menu"
              aria-label="Section navigation"
              initial={{ opacity: 0, y: reduced ? 0 : -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: reduced ? 0 : -4,
                transition: { duration: reduced ? 0 : 0.16, ease: "easeOut" },
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 340, damping: 34, mass: 0.9 }
              }
              className="absolute inset-x-0 top-full border-b border-white/[0.08] bg-black/85 backdrop-blur-xl"
            >
              <ul className="px-2 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-1">
                {menuItems.map((item, i) => {
                  const isActive = item.id === activeId;
                  return (
                    <li
                      key={item.id}
                      className={i > 0 ? "border-t border-white/[0.06]" : undefined}
                    >
                      <button
                        type="button"
                        onClick={() => go(item.id)}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex min-h-[52px] w-full touch-manipulation items-center justify-between px-4 text-left outline-none"
                      >
                        <span
                          className={`text-[15px] font-medium tracking-[0.01em] ${
                            isActive ? "text-foreground" : "text-white/55"
                          }`}
                        >
                          {item.label}
                        </span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-foreground"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
