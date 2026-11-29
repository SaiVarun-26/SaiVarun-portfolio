import { motion } from "framer-motion";
import { profile } from "@/config/portfolio";
import { spring } from "@/lib/motion";

type ResumeButtonProps = {
  show: boolean;
};

/**
 * Fixed resume button, top-right. It exists once the intro has handed
 * over — no fade, no slide. On hover the border brightens and the arrow
 * nudges to the right under a spring. No default browser effects.
 *
 * Hidden below `md`, where the mobile top bar carries the same action.
 */
export function ResumeButton({ show }: ResumeButtonProps) {
  if (!show) return null;

  return (
    <motion.a
      href={profile.resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-8 top-8 z-40 hidden items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium tracking-[0.02em] text-foreground outline-none md:flex"
      style={{ borderColor: "hsl(0 0% 100% / 0.14)" }}
      whileHover={{ borderColor: "hsl(0 0% 100% / 0.45)" }}
    >
      <span>Resume</span>
      <motion.span
        className="inline-block"
        initial={false}
        whileHover={{ x: 3 }}
        transition={spring.micro}
        aria-hidden="true"
      >
        {/* minimal arrow */}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 7h8M7 3l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </motion.a>
  );
}
