import { motion } from "framer-motion";

type BackgroundProps = {
  show: boolean;
};

/**
 * Ambient layer over the pure-black canvas.
 *
 * Deliberately quiet: one static wash of light falling from the top of the
 * viewport and the film-grain overlay. No drifting blob, no bloom, nothing
 * that competes with the typography or costs a repaint per frame.
 */
export function Background({ show }: BackgroundProps) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      >
        <div className="absolute inset-x-0 top-0 h-[52vh] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.022),transparent)]" />
      </motion.div>

      <div className="film-grain" aria-hidden="true" />
    </>
  );
}
