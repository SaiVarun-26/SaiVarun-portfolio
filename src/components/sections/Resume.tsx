import { forwardRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { profile, resume } from "@/config/portfolio";
import { spring } from "@/lib/motion";

/**
 * Resume — an editorial reading of the PDF, not an embedded viewer.
 *
 * A small label column on the left holds the contact details; the reading
 * column on the right carries the summary, experience, education, skills
 * and projects, divided by hairlines instead of cards. The type is painted
 * on the first frame and never animates; only the links and buttons move
 * under the pointer.
 */
export const Resume = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section
      id="resume"
      data-section="resume"
      ref={ref}
      className="relative w-full px-6 pb-[clamp(96px,11vw,152px)] pt-[clamp(72px,8vw,120px)] sm:px-8"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        {/* ── Header: label in the margin, headline on the right ── */}
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="block h-px w-7 bg-white/25" />
              <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-white/45">
                {resume.eyebrow}
              </span>
            </div>
          </div>

          <div className="lg:col-span-9 lg:col-start-4">
            <h2 className="max-w-[18ch] text-balance text-[clamp(38px,5.2vw,74px)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
              {resume.title}
            </h2>
            <p className="mt-7 max-w-[32rem] text-[16px] font-medium leading-[1.7] text-white/45 sm:text-[17px]">
              {resume.intro}
            </p>
          </div>
        </div>

        {/* Hairline under the header */}
        <div
          aria-hidden="true"
          className="mt-[clamp(40px,4.4vw,64px)] h-px w-full bg-white/[0.09]"
        />

        <div className="mt-[clamp(40px,4.6vw,64px)] grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-14">
          {/* ── Margin: contact + snapshot ── */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-white">
                {resume.contact.name}
              </p>
              <p className="mt-1.5 text-[14px] font-medium leading-[1.6] text-white/40">
                {resume.education.degree}
                <br />
                {resume.education.specialization}
              </p>

              <ul className="mt-9 flex flex-col gap-4 border-t border-white/[0.08] pt-6">
                <li className="list-none">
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
                </li>

                <li className="list-none">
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
                </li>

                <li className="list-none">
                  <p className="flex flex-col gap-1">
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-white/30">
                      Currently at
                    </span>
                    <span className="text-[14px] font-medium leading-[1.6] text-white/70">
                      {resume.contact.location}
                    </span>
                  </p>
                </li>
              </ul>

              <ul
                className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6"
                aria-label="Profile links"
              >
                {resume.contact.links.map((link) => (
                  <li key={link.label} className="list-none">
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
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ── Reading column ── */}
          <div className="lg:col-span-8 lg:col-start-5">
            {/* Profile */}
            <div className="border-t border-white/[0.08] pt-8 lg:border-t-0 lg:pt-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30">
                Professional Summary
              </p>
              <p className="mt-5 max-w-[38rem] text-[clamp(18px,1.7vw,21px)] font-medium leading-[1.65] text-white/75">
                {resume.objective}
              </p>
            </div>

            {/* Education */}
            <div className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30">
                Education
              </p>

              <div className="mt-6">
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
              </div>
            </div>

            {/* Experience */}
            <div className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30">
                Experience
              </p>

              <div className="flex flex-col gap-9">
                {resume.experience.map((job, i) => (
                  <article
                    key={job.company}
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
                  </article>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30">
                Technical Skills
              </p>

              <ul className="mt-6 flex flex-col">
                {resume.skills.map((group) => (
                  <li
                    key={group.label}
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
                  </li>
                ))}
              </ul>
            </div>

            {/* Projects */}
            <div className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30">
                Projects
              </p>

              <ul className="mt-6 flex flex-col gap-7">
                {resume.projects.map((project) => (
                  <li
                    key={project.title}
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
                  </li>
                ))}
              </ul>
            </div>

            {/* Position of Responsibility */}
            <div className="mt-[clamp(44px,5vw,64px)] border-t border-white/[0.08] pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/30">
                Position of Responsibility
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {resume.responsibilities.map((line) => (
                  <li
                    key={line}
                    className="relative list-none pl-5 text-[14px] font-medium leading-[1.75] text-white/65 before:absolute before:left-0 before:top-[0.72em] before:h-[3px] before:w-[3px] before:rounded-full before:bg-white/25"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Actions ── */}
        <div className="mt-[clamp(56px,6vw,88px)] flex flex-col gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] font-medium tracking-[0.02em] text-white/30">
            Last updated {resume.updated} · one page, PDF
          </p>

          <div className="flex flex-wrap items-center gap-3">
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
          </div>
        </div>
      </div>
    </section>
  );
});

Resume.displayName = "Resume";
