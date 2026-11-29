import { forwardRef, useId, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { contact } from "@/config/portfolio";
import { ease, spring } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onValue: (value: string) => void;
  active: boolean;
  onFocus: () => void;
  onBlur: () => void;
  textarea?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder: string;
};

/**
 * A single underlined field. The hairline under it is replaced by a
 * brighter line that draws left-to-right on focus, with a soft glow
 * underneath — no boxes, no glass.
 */
function Field({
  id,
  label,
  value,
  onValue,
  active,
  onFocus,
  onBlur,
  textarea,
  type = "text",
  autoComplete,
  placeholder,
}: FieldProps) {
  const inputClass =
    "mt-3 w-full resize-none bg-transparent pb-4 text-[16px] font-medium text-white outline-none placeholder:text-white/20";

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`block text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
          active ? "text-white/80" : "text-white/35"
        }`}
      >
        {label}
      </label>

      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={3}
          required
          value={value}
          placeholder={placeholder}
          onChange={(e) => onValue(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          className={inputClass}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required
          autoComplete={autoComplete}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onValue(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          className={inputClass}
        />
      )}

      {/* resting hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.12]"
      />
      {/* animated hairline */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-white/75 shadow-[0_0_12px_rgba(255,255,255,0.25)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
      />
      {/* glow */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -bottom-1 h-5 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.09),transparent_70%)] transition-opacity duration-500 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const REQUEST_TIMEOUT_MS = 15_000;
const FRIENDLY_ERROR =
  "I couldn't send your message right now. You can also reach me directly at k.saivaruntej@gmail.com.";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "sending" | "success" | "error";

type Web3FormsPayload = {
  access_key: string;
  name: string;
  email: string;
  message: string;
  subject: string;
  from_name: string;
  replyto: string;
  botcheck: boolean;
};

type SubmitResult =
  | { kind: "ok" }
  | { kind: "error"; message: string };

const ok = (): SubmitResult => ({ kind: "ok" });

/**
 * API failures are never shown to the visitor; their real cause is logged to
 * the console (status, API message and raw body) so the form stays friendly
 * while remaining debuggable.
 */
function failed(
  message: string,
  details: { status?: number; rawBody?: string; cause?: unknown }
): SubmitResult {
  console.error("[contact] Web3Forms submission failed", { message, ...details });
  return { kind: "error", message };
}

type Web3FormsReply = {
  success?: boolean;
  message?: string;
};

/** Vite inlines VITE_* variables at build time; anything else is a setup bug. */
function readAccessKey(): string {
  const raw: unknown = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  return typeof raw === "string" ? raw.trim() : "";
}

let warnedAboutMissingKey = false;

function warnMissingAccessKey(): void {
  if (warnedAboutMissingKey) return;
  warnedAboutMissingKey = true;
  console.warn(
    "[contact] Web3Forms is not configured: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY is undefined or empty.\n" +
      "  1. Get a key at https://web3forms.com.\n" +
      "  2. Locally: add VITE_WEB3FORMS_ACCESS_KEY=<your key> to .env in the project root, then restart `npm run dev` (Vite only reads .env at startup).\n" +
      "  3. On Vercel: add VITE_WEB3FORMS_ACCESS_KEY under Project Settings → Environment Variables, then redeploy (Vite inlines it at build time, so an old build keeps the old value)."
  );
}

/** Never trust the body: Web3Forms can answer with HTML on 5xx/CDN errors. */
function parseReply(rawBody: string): Web3FormsReply | null {
  if (!rawBody) return null;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (typeof parsed !== "object" || parsed === null) return null;
    return parsed as Web3FormsReply;
  } catch {
    return null;
  }
}

async function submitToWeb3Forms(
  payload: Web3FormsPayload
): Promise<SubmitResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const rawBody = await response.text();
    const reply = parseReply(rawBody);
    const apiMessage =
      typeof reply?.message === "string" ? reply.message.trim() : "";

    if (import.meta.env.DEV) {
      console.groupCollapsed(
        `[contact] Web3Forms response ${response.status} ${response.statusText}`
      );
      console.log("POST", WEB3FORMS_ENDPOINT);
      console.log("payload", { ...payload, access_key: "***redacted***" });
      console.log("status", response.status, response.statusText);
      console.log("raw body", rawBody);
      console.log("parsed body", reply);
      console.groupEnd();
    }

    // Unreadable body (HTML error page, truncated JSON…).
    if (rawBody && reply === null) {
      return failed("Invalid response body from Web3Forms", {
        status: response.status,
        rawBody,
      });
    }

    if (!response.ok) {
      return failed(apiMessage || `Web3Forms returned HTTP ${response.status}`, {
        status: response.status,
        rawBody,
      });
    }

    if (reply === null || reply.success !== true) {
      return failed(apiMessage || "Web3Forms reported success:false", {
        status: response.status,
        rawBody,
      });
    }

    return ok();
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error("[contact] Web3Forms request failed", error);
    }

    if (error instanceof Error && error.name === "AbortError") {
      return failed(`Request timed out after ${REQUEST_TIMEOUT_MS}ms`, {
        cause: error,
      });
    }

    // Browsers surface DNS/CORS/offline failures as TypeError.
    return failed("Network error reaching Web3Forms", { cause: error });
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Contact — centred, spacious, dark. A form that posts to Web3Forms, drifting
 * particles behind it, and nothing brighter than white on black.
 */
export const Contact = forwardRef<HTMLElement>((_, ref) => {
  const reduced = usePrefersReducedMotion();
  const baseId = useId();

  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [active, setActive] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const botcheckRef = useRef<HTMLInputElement>(null);
  const sending = status === "sending";

  // Deterministic star field: positions stay put between renders.
  const stars = useMemo(() => {
    let seed = 48271;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    return Array.from({ length: 34 }, () => ({
      x: rand() * 100,
      y: rand() * 100,
      size: rand() < 0.78 ? 1 : 2,
      delay: rand() * 7,
      duration: 10 + rand() * 12,
      drift: 6 + rand() * 16,
      peak: 0.22 + rand() * 0.3,
    }));
  }, []);

  const fail = (message: string) => {
    setErrorMessage(message);
    setStatus("error");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name || !email || !message) {
      fail("Please fill in your name, email and message before sending.");
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      fail("Please enter a valid email address.");
      return;
    }

    const accessKey = readAccessKey();
    if (!accessKey) {
      warnMissingAccessKey();
      fail(
        "The contact form is missing its Web3Forms access key. Please email me directly instead."
      );
      return;
    }

    setErrorMessage(null);
    setStatus("sending");

    const result = await submitToWeb3Forms({
      access_key: accessKey,
      name,
      email,
      message,
      subject: `Portfolio enquiry — ${name}`,
      from_name: "Portfolio Contact",
      replyto: email,
      botcheck: botcheckRef.current?.checked ?? false,
    });

    if (result.kind === "error") {
      // The real reason is already in the console; the visitor gets a warm one.
      fail(FRIENDLY_ERROR);
      return;
    }

    // Only a confirmed send clears the fields.
    setValues({ name: "", email: "", message: "" });
    setErrorMessage(null);
    setStatus("success");
  };

  return (
    <section
      id="contact"
      data-section="contact"
      ref={ref}
      className="relative w-full overflow-hidden px-6 pb-[clamp(96px,11vw,152px)] pt-[clamp(80px,9vw,132px)] sm:px-8"
    >
      {/* Slow particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((star, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            initial={{ opacity: star.peak * 0.5 }}
            animate={
              reduced
                ? undefined
                : {
                    opacity: [star.peak * 0.35, star.peak, star.peak * 0.35],
                    y: [0, -star.drift, 0],
                  }
            }
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-[720px]">
        {/* Heading */}
        <motion.div
          className="flex flex-col items-center text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { ...spring.soft, delay: 0 },
              },
            }}
            className="flex items-center gap-3"
          >
            <span aria-hidden="true" className="block h-px w-6 bg-white/25" />
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-white/45">
              Contact
            </span>
            <span aria-hidden="true" className="block h-px w-6 bg-white/25" />
          </motion.div>

          <motion.h2
            variants={{
              hidden: reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" },
              visible: {
                opacity: 1,
                y: 0,
                clipPath: "inset(0 0 0% 0)",
                transition: reduced
                  ? { duration: 0.5, delay: 0.08 }
                  : { ...spring.soft, delay: 0.08 },
              },
            }}
            className="mt-8 text-balance text-[clamp(38px,6vw,80px)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground"
          >
            Let&rsquo;s Build
            <br />
            Something Together
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { ...spring.soft, delay: 0.18 },
              },
            }}
            className="mt-7 max-w-[27rem] text-balance text-[16px] font-medium leading-[1.65] text-white/50 sm:text-[17px]"
          >
            Have a project in mind, a role to fill, or just an idea worth
            talking through? Tell me about it.
          </motion.p>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="mt-[clamp(44px,5vw,68px)] flex flex-col gap-[clamp(24px,3vw,34px)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Honeypot: hidden from people, tempting to bots. */}
          <input
            ref={botcheckRef}
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            style={{ display: "none" }}
          />

          {[
            {
              key: "name" as const,
              label: "Name",
              placeholder: "Your name",
              autoComplete: "name",
            },
            {
              key: "email" as const,
              label: "Email",
              placeholder: "you@example.com",
              type: "email",
              autoComplete: "email",
            },
          ].map((field, i) => (
            <motion.div
              key={field.key}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { ...spring.soft, delay: 0.06 + i * 0.07 },
                },
              }}
            >
              <Field
                id={`${baseId}-${field.key}`}
                label={field.label}
                placeholder={field.placeholder}
                type={field.type}
                autoComplete={field.autoComplete}
                value={values[field.key]}
                onValue={(v) =>
                  setValues((prev) => ({ ...prev, [field.key]: v }))
                }
                active={active === field.key}
                onFocus={() => setActive(field.key)}
                onBlur={() => setActive(null)}
              />
            </motion.div>
          ))}

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { ...spring.soft, delay: 0.2 },
              },
            }}
          >
            <Field
              id={`${baseId}-message`}
              label="Message"
              placeholder="What are we building?"
              textarea
              value={values.message}
              onValue={(v) => setValues((prev) => ({ ...prev, message: v }))}
              active={active === "message"}
              onFocus={() => setActive("message")}
              onBlur={() => setActive(null)}
            />
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { ...spring.soft, delay: 0.27 },
              },
            }}
            className="mt-2"
          >
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={sending ? undefined : { y: -2 }}
              whileTap={sending ? undefined : { y: 0, scale: 0.995 }}
              transition={spring.micro}
              className="group relative flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 py-[18px] text-[15px] font-semibold tracking-[0.01em] text-black outline-none transition-shadow duration-500 hover:shadow-[0_0_50px_rgba(255,255,255,0.18)] focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:shadow-none motion-reduce:hover:shadow-none"
            >
              {sending ? "Sending…" : "Send Message"}
              <ArrowRight
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
              />
            </motion.button>

            <p
              role="status"
              aria-live="polite"
              className="mt-6 text-center text-[13px] leading-[1.6] text-white/35"
            >
              {status === "success" ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, ease: ease.standard }}
                  className="text-white/70"
                >
                  ✓ Message sent successfully.
                  <br />
                  I&rsquo;ll get back to you as soon as I can.
                </motion.span>
              ) : status === "error" ? (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, ease: ease.standard }}
                  className="text-white/70"
                >
                  {errorMessage ?? FRIENDLY_ERROR}
                </motion.span>
              ) : (
                <>
                  Prefer email?{" "}
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-white/65 underline decoration-white/20 underline-offset-4 transition-colors duration-300 hover:text-white hover:decoration-white/60"
                  >
                    {contact.email}
                  </a>
                </>
              )}
            </p>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
});

Contact.displayName = "Contact";
