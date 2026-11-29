import { forwardRef, type ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  /**
   * Full viewport height with the content centred. Turn this off for a
   * short interlude so the page keeps scrolling without a blank screen.
   */
  fullHeight?: boolean;
};

/**
 * A full-height section. The content is painted at rest on the first
 * frame — it used to be revealed on scroll, and no longer is. The page
 * simply scrolls over it. Registers a ref so the page can observe it
 * for the active-nav state.
 */
export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ id, children, className, fullHeight = true }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        data-section={id}
        className={`relative flex w-full items-center justify-center px-8 py-28 ${
          fullHeight ? "min-h-screen" : ""
        } ${className ?? ""}`}
      >
        <div className="w-full">{children}</div>
      </section>
    );
  }
);

Section.displayName = "Section";
