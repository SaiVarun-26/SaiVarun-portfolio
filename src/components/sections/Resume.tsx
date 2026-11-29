import { forwardRef } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { profile, resume } from "@/config/portfolio";
import { spring } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

const viewport = { once: true, amount: 0.15 } as const;
const step = 0.08;

/**
 * Resume — an editorial reading of the PDF, not an embedded viewer.
 *
 * A small label column on the left holds the contact details; the reading
 * column on the right carries the summary, experience, education, skills
 * and projects, divided by hairlines instead of cards. Everything reveals
 * with the site's masked rise, on the shared spring.
 */
export const Resume = forwardRef<HTMLElement>((_, ref) => {
  const reduced = usePrefersReducedMotion();

  const rise = (delay = 0): Variants =>
    reduced
      ? {
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.45, delay } },
        }
      : {
          hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
          visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { ...spring.soft, delay },
          },
        };

  const unmask = (delay = 0): Variants =>
    reduced
      ? rise(delay)
      : {
          hidden: { opacity: 0, y: 20, clipPath: "inset(0 0 100% 0)" },
          visible: {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            transition: { ...spring.soft, delay },
          },
        };

  const list: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduced ? 0 : 0.05 },
    },
  };

  const item: Variants = rise(0);

  return (
    <section
      id="resume"
      data-section="resume"
      ref={ref}
      className="relative w-full px-6 pb-[clamp(96px,11vw,152px)] pt-[clamp(72px,8vw,120px)] sm:px-8"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        {/* ── Header: label in the margin, headline on the right ── */}
        <motion.div
          className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className="lg:col-span-3">
            <motion.div variants={rise(0)} className="flex items-center gap-3">
              <motion.span
                aria-hidden="true"
                className="block h-px bg-white/25"
                initial={{ width: 0 }}
                whileInView={{ width: 28 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-white/45">
                {resume.eyebrow}
              </span>
            </motion.div>
          </div>

          <div className="lg:col-span-9 lg:col-start-4">
            <motion.h2
              variants={unmask(0.06)}
              className="max-w-[18ch] text-balance text-[clamp(38px,5.2vw,74px)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground"
            >
              {resume.title}
            </motion.h2>
            <motion.p
              variants={rise(0.16)}
              className="mt-7 max-w-[32rem] text-[16px] font-medium leading-[1.7] text-white/45 sm:text-[17px]"
            >
              {resume.intro}
            </motion.p>
          </div>
        </motion.div>

        {/* Hairline under the header */}
        <motion.div
          aria-hidden="true"
          className="mt-[clamp(40px,4.4vw,64px)] h-px w-full origin-left bg-white/[0.09]"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="mt-[clamp(40px,4.6vw,64px)] grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-14">
          {/* ── Margin: contact + snapshot ── */}
          <motion.aside
            className="lg:col-span-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="lg:sticky lg:top-24">
              <motion.p
                variants={rise(0)}
                className="text-[15px] font-semibold tracking-[-0.01em] text-white"
              >
                {resume.contact.name}
              </motion.p>
              <motion.p
                variants={rise(0.04)}
                className="mt-1.5 text-[14px] font-medium leading-[1.6] text-white/40"
              >
                {resume.education.degree}
                <br />
                {resume.education.specialization}
              </motion.p>

              <motion.ul
                variants={list}
                className="mt-9 flex flex-col gap-4 border-t border-white/[0.08] pt-6"
              >
                <motion.li variants={item} className="list-none">
                  <a
                    href={`mailto:${resume.contact.email}`}
                    className="group inline-flex flex-col gap-1 outline-none"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-white/30">
                      Email
                    </span>
                    <span className="relative text-[14px] font-medium text-white/70 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                      {resume.contact.email}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white/40 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                      />
                    </span>
                  </a>
                </motion.li>

                <motion.li variants={item} className="list-none">
                  <a
                    href={`tel:${resume.contact.phone.replace(/\s/g, "")}`}
                    className="group inline-flex flex-col gap-1 outline-none"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-white/30">
                      Phone
                    </span>
                    <span className="relative text-[14px] font-medium text-white/70 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                      {resume.contact.phone}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white/40 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                      />
                    </span>
                  </a>
                </motion.li>

                <motion.li variants={item} className="list-none">
                  <p className="flex flex-col gap-1">
                                          <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-white/30">
                        Currently at
                      </span>
                    <span className="text-[14px] font-medium leading-[1.6] text-white/70">
                      {resume.contact.location}
                    </span>
                  </p>
                </motion.li>
              </motion.ul>

              <motion.ul
                variants={list}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6"
                aria-label="Profile links"
              >
                {resume.contact.links.map((link) => (
                  <motion.li key={link.label} variants={item} className="list-none">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-white/55 outline-none transition-colors duration-300 hover:text-white focus-visible:text-white"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="text-white/30 transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      />
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.aside>

          {/* ── Reading column ── */}
          <div className="lg:col-span-8 lg:col-start-5">
            {/* Profile */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="border-t border-white/[0.08] pt-8 lg:border-t-0 lg:pt-0"
            >
              <motion.p
                variants={rise(0)}
                className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30"
              >
                Professional Summary
              </motion.p>
              <motion.p
                variants={rise(0.06)}
                className="mt-5 max-w-[38rem] text-[clamp(18px,1.7vw,21px)] font-medium leading-[1.65] text-white/75"
              >
                {resume.objective}
              </motion.p>
            </motion.div>

            {/* Education */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8"
            >
              <motion.p
                variants={rise(0)}
                className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30"
              >
                Education
              </motion.p>

              <motion.div variants={rise(0.06)} className="mt-6">
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <h3 className="text-[clamp(18px,1.6vw,20px)] font-semibold leading-[1.35] tracking-[-0.015em] text-white">
                    {resume.education.institution}
                  </h3>
                  <span className="shrink-0 text-[12px] font-medium tabular-nums tracking-[0.02em] text-white/35">
                    {resume.education.period}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] font-medium leading-[1.6] text-white/50">
                  {resume.education.degree}, {resume.education.specialization} ·{" "}
                  {resume.education.campus}
                </p>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[13px] font-medium text-white/45">
                  <span>
                    CGPA{" "}
                    <span className="text-[15px] tabular-nums text-white/80">
                      {resume.education.cgpa}
                    </span>
                  </span>
                  <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:block" />
                  <span>
                    Semester 4 GPA{" "}
                    <span className="text-[15px] tabular-nums text-white/80">
                      {resume.education.semesterGpa}
                    </span>
                  </span>
                </p>
              </motion.div>
            </motion.div>

            {/* Experience */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8"
            >
              <motion.p
                variants={rise(0)}
                className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30"
              >
                Experience
              </motion.p>

              <div className="flex flex-col gap-9">
                {resume.experience.map((job, i) => (
                  <motion.article
                    key={job.company}
                    variants={rise(0.06 + i * step)}
                    className={i === 0 ? "mt-6" : ""}
                  >
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                      <h3 className="text-[clamp(18px,1.6vw,20px)] font-semibold leading-[1.35] tracking-[-0.015em] text-white">
                        {job.company}
                      </h3>
                      {job.period && (
                        <span className="shrink-0 text-[12px] font-medium tracking-[0.02em] text-white/35">
                          {job.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[14px] font-medium leading-[1.6] text-white/50">
                      {job.role} · {job.mode}
                    </p>
                    <p className="mt-4 text-[14px] font-medium leading-[1.6] text-white/70">
                      <span className="text-white/35">Project — </span>
                      {job.project}
                      <span className="text-white/40">, {job.projectDescription}</span>
                    </p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {job.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="relative pl-5 text-[14px] font-medium leading-[1.7] text-[#D4D4D8] before:absolute before:left-0 before:top-[0.72em] before:h-[3px] before:w-[3px] before:rounded-full before:bg-white/30"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8"
            >
              <motion.p
                variants={rise(0)}
                className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30"
              >
                Technical Skills
              </motion.p>

              <motion.ul variants={list} className="mt-6 flex flex-col">
                {resume.skills.map((group) => (
                  <motion.li
                    key={group.label}
                    variants={item}
                    className="group grid grid-cols-1 gap-y-1.5 border-b border-white/[0.06] py-3.5 first:pt-0 last:border-b-0 sm:grid-cols-[10.5rem_1fr] sm:gap-x-6"
                  >
                    <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/35 transition-colors duration-300 group-hover:text-white/60">
                      {group.label}
                    </span>
                    <span className="flex flex-wrap gap-x-2 gap-y-1 text-[14px] font-medium leading-[1.6] text-white/70">
                      {group.items.map((tech, index) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          {tech}
                          {index < group.items.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="h-[3px] w-[3px] rounded-full bg-white/20"
                            />
                          )}
                        </span>
                      ))}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Projects */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8"
            >
              <motion.p
                variants={rise(0)}
                className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30"
              >
                Projects
              </motion.p>

              <ul className="mt-6 flex flex-col gap-7">
                {resume.projects.map((project, i) => (
                  <motion.li
                    key={project.title}
                    variants={rise(0.04 + i * step)}
                    className="group list-none border-b border-white/[0.06] pb-7 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        aria-hidden="true"
                        className="pt-1 text-[11px] font-medium tabular-nums tracking-[0.16em] text-white/25 transition-colors duration-300 group-hover:text-white/55"
                      >
                        {project.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                          <h3 className="text-[16px] font-semibold leading-[1.4] tracking-[-0.01em] text-white">
                            {project.title}
                          </h3>
                          <div className="flex shrink-0 items-center gap-4">
                            {project.links.map((link) => (
                              <a
                                key={link.label}
                                href={link.url}
                                target={link.url.startsWith("http") ? "_blank" : undefined}
                                rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                                className="group/link inline-flex items-center gap-1 text-[12px] font-medium text-white/45 outline-none transition-colors duration-300 hover:text-white focus-visible:text-white"
                              >
                                {link.label}
                                <ArrowUpRight
                                  size={11}
                                  strokeWidth={1.8}
                                  aria-hidden="true"
                                  className="transition-transform duration-300 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/link:translate-x-0 motion-reduce:group-hover/link:translate-y-0"
                                />
                              </a>
                            ))}
                          </div>
                        </div>
                        <p className="mt-1 text-[13px] font-medium leading-[1.6] text-white/40">
                          {project.tagline}
                        </p>
                        <p className="mt-3 text-[11px] font-medium uppercase leading-[1.7] tracking-[0.1em] text-white/30">
                          {project.tech.join(" · ")}
                        </p>
                        <ul className="mt-3 flex flex-col gap-1.5">
                          {project.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="relative pl-4 text-[13.5px] font-medium leading-[1.7] text-white/65 before:absolute before:left-0 before:top-[0.75em] before:h-[3px] before:w-[3px] before:rounded-full before:bg-white/25"
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Position of Responsibility */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8"
            >
              <motion.p
                variants={rise(0)}
                className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30"
              >
                Position of Responsibility
              </motion.p>
              <motion.ul variants={list} className="mt-6 flex flex-col gap-3">
                {resume.responsibilities.map((line) => (
                  <motion.li
                    key={line}
                    variants={item}
                    className="relative list-none pl-5 text-[14px] font-medium leading-[1.75] text-white/65 before:absolute before:left-0 before:top-[0.72em] before:h-[3px] before:w-[3px] before:rounded-full before:bg-white/25"
                  >
                    {line}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>

        {/* ── Actions ── */}
        <motion.div
          className="mt-[clamp(56px,6vw,88px)] flex flex-col gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.p
            variants={rise(0)}
            className="text-[12px] font-medium tracking-[0.02em] text-white/30"
          >
            Last updated {resume.updated} · one page, PDF
          </motion.p>

          <motion.div variants={rise(0.06)} className="flex flex-wrap items-center gap-3">
            <motion.a
              href={profile.resumeUrl}
              download={resume.fileName}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0, scale: 0.995 }}
              transition={spring.micro}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-black outline-none transition-shadow duration-500 hover:shadow-[0_0_44px_rgba(255,255,255,0.16)] focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:hover:shadow-none"
            >
              Download Resume
              <ArrowDownToLine
                size={15}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-y-0.5 motion-reduce:group-hover:translate-y-0"
              />
            </motion.a>

            <motion.a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0, scale: 0.995 }}
              transition={spring.micro}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/[0.14] px-7 py-3.5 text-[14px] font-medium tracking-[0.01em] text-white/80 outline-none transition-[border-color,color] duration-500 hover:border-white/40 hover:text-white focus-visible:border-white/60 focus-visible:text-white"
            >
              View PDF
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

Resume.displayName = "Resume";
