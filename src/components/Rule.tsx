import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

type RuleProps = {
  className?: string;
};

/**
 * A hairline that draws itself from the left as it enters the viewport.
 * Transform-only, 500ms, once, with no delay — it moves with its section,
 * never after it.
 */
export function Rule({ className }: RuleProps) {
  const reduced = usePrefersReducedMotion();
  const base = `h-px w-full origin-left ${className ?? "bg-white/[0.09]"}`;

  if (reduced) {
    return <div aria-hidden="true" className={base} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={base}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: ease.settle }}
    />
  );
}
