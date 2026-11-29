import { motion, useMotionValue, useSpring } from "framer-motion";
import { profile } from "@/config/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * The hero. Left-aligned, vertically centred, and typographic.
 *
 * The headline is two lines on every desktop width. It is sized in
 * container query units (cqw), so the longest line ("around everyday
 * friction.", measured at ~12.3em) is always about 93% of the available
 * width and
 * cannot wrap, from a 14" laptop to a 27" monitor. Below `md` the lines
 * are allowed to wrap naturally.
 *
 * The name carries `layoutId="intro-name"` for the intro glide.
 *
 * Nothing here animates on scroll: the copy is present from the first
 * frame. Only the cursor parallax moves.
 */
export function Hero() {
  const reduced = usePrefersReducedMotion();

  // Subtle cursor parallax (3–6px). Almost imperceptible by design.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tx = useSpring(px, { stiffness: 60, damping: 18 });
  const ty = useSpring(py, { stiffness: 60, damping: 18 });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reduced) return;
    const nx = e.clientX / window.innerWidth - 0.5; // -0.5 … 0.5
    const ny = e.clientY / window.innerHeight - 0.5;
    px.set(nx * 10); // → max ~5px
    py.set(ny * 10);
  };

  return (
    <section
      id="hero"
      data-section="hero"
      onPointerMove={handlePointerMove}
      // On md+ the side gutters leave room for the fixed left navigation
      // and scale with the screen, so the content block stays centred.
      // Below md the section clears the fixed top bar and the home
      // indicator, and uses svh so mobile browser chrome cannot crop it.
      className="relative flex min-h-[100svh] w-full items-center justify-center px-6 pb-24 pt-[calc(env(safe-area-inset-top)+6rem)] md:min-h-screen md:px-[clamp(140px,12vw,220px)] md:py-0"
    >
      <div className="w-full">
        <motion.div
          style={{ x: reduced ? 0 : tx, y: reduced ? 0 : ty }}
          className="mx-auto flex w-full max-w-[1400px] flex-col items-start text-left"
        >
          {/* Name: shared-layout target for the intro glide. */}
          <motion.div
            layoutId="intro-name"
            layout="position"
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 150, damping: 24, mass: 1 }
            }
            className="mb-[clamp(20px,2.2vw,32px)] text-[clamp(28px,3.4vw,32px)] font-medium tracking-[0.02em] text-foreground"
          >
            {profile.fullName}
          </motion.div>

          {/* Headline: two lines. The wrapper is the size container. */}
          <div className="w-full [container-type:inline-size]">
            <h1
              className="font-black text-foreground text-[2.5rem] md:[font-size:clamp(2rem,7.6cqw,6.5rem)]"
              style={{
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                fontFeatureSettings: '"kern" 1',
              }}
            >
              {profile.headline.map((text) => (
                // Each line is its own mask. The bottom padding (offset by
                // a matching negative margin) keeps descenders from being
                // clipped without changing the line rhythm.
                <span
                  key={text}
                  className="block overflow-hidden pb-[0.14em] -mb-[0.14em] md:whitespace-nowrap"
                >
                  <span className="block">{text}</span>
                </span>
              ))}
            </h1>
          </div>

          {/* Subtitle: a human sentence, neutral gray. */}
          <p
            className="mt-[clamp(28px,3vw,44px)] max-w-[36rem] text-balance text-[clamp(17px,1.4vw,20px)] font-medium leading-[1.55] tracking-[0.01em]"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            {profile.subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
