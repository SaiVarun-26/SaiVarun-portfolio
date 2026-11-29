import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

type SettleInProps = {
  children: ReactNode;
  className?: string;
};

/**
 * The only scroll-triggered motion on the page: the section's container
 * settling into place.
 *
 * It moves the *surface*, never the words — the copy is painted at full
 * size and full legibility from the first frame; only the block that holds
 * it drifts up 10px, grows from 0.995 to 1 and lifts from 97% to 100%
 * opacity. 450ms on the settle curve, once, with no bounce, no delay and no
 * stagger: everything inside arrives together.
 *
 * The resting transform is `none`, so sticky descendants and hairlines
 * behave exactly as they would without it.
 */
export function SettleIn({ children, className }: SettleInProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.97, y: 10, scale: 0.995 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: ease.settle }}
    >
      {children}
    </motion.div>
  );
}
