import { useEffect } from "react";
import { Link } from "react-router-dom";

const PAGE_TITLE = "Page not found - Sai Varun Tej";

/**
 * The document is shared by every route, so the 404 route sets its own title
 * and asks crawlers not to index it. Both are restored on unmount.
 */
function useNotFoundMetadata() {
  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.getAttribute("content") ?? null;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute("href") ?? null;

    document.title = PAGE_TITLE;
    robots?.setAttribute("content", "noindex, follow");
    canonical?.remove();

    return () => {
      document.title = previousTitle;
      if (robots && previousRobots !== null) robots.setAttribute("content", previousRobots);
      if (canonical && previousCanonical) canonical.setAttribute("href", previousCanonical);
    };
  }, []);
}

const NotFound = () => {
  useNotFoundMetadata();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-8 text-center">
      <p
        className="mb-6 text-sm font-medium uppercase tracking-[0.3em]"
        style={{ color: "hsl(var(--muted-foreground))" }}
      >
        404
      </p>
      <h1
        className="font-black text-foreground"
        style={{
          fontSize: "clamp(48px, 10vw, 120px)",
          lineHeight: 0.92,
          letterSpacing: "-0.02em",
        }}
      >
        Lost the thread.
      </h1>
      <Link
        to="/"
        className="group mt-10 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium tracking-[0.02em] text-foreground transition-colors duration-300 hover:border-white/40"
        style={{ borderColor: "hsl(0 0% 100% / 0.14)" }}
      >
        Back home
      </Link>
    </main>
  );
};

export default NotFound;
