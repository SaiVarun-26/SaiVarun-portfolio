import { useEffect, useState } from "react";

type ScrollIndicatorProps = {
  show: boolean;
};

/**
 * A quiet "scroll" cue centred at the bottom of the hero. It is either
 * present or gone — it never fades, and the rule beneath it never
 * breathes. It leaves the moment the visitor starts scrolling.
 */
export function ScrollIndicator({ show }: ScrollIndicatorProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show || scrolled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+2rem)] left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      <span
        className="text-[11px] font-medium uppercase tracking-[0.3em]"
        style={{ color: "hsl(var(--muted-foreground))" }}
      >
        Scroll
      </span>
      <span
        className="h-8 w-px"
        style={{
          background:
            "linear-gradient(to bottom, hsl(0 0% 100% / 0.5), transparent)",
        }}
      />
    </div>
  );
}
