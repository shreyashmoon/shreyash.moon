"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";
import { leadership, profile, projects, skillGroups } from "@/data/portfolio";
import Contact from "./Contact";
import Navbar from "./Navbar";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import WaveCanvas from "./WaveCanvas";

const heroParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const heroChild = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function DeveloperProfile({ toggle }: { toggle: ReactNode }) {
  return (
    <div className="relative">
      <WaveCanvas />
      <Navbar toggle={toggle} />

      <main className="relative z-10">
        {/* About / hero */}
        <section
          id="about"
          className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-8 px-4 pb-20 pt-24 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-40"
        >
          <motion.div
            variants={heroParent}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1"
          >
            <motion.p
              variants={heroChild}
              className="font-mono text-xs font-semibold uppercase tracking-[0.32em] text-aqua"
            >
              Front-End Developer
            </motion.p>
            <motion.h1
              variants={heroChild}
              className="mt-4 text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl"
            >
              Shreyash Moon{" "}
            </motion.h1>
            <motion.p variants={heroChild} className="mt-3 font-mono text-sm text-zinc-400">
              {profile.degree}
            </motion.p>
            <motion.p variants={heroChild} className="mt-6 leading-relaxed text-zinc-300">
              I like creating websites that are both useful and visually appealing.
              As a front-end developer, I&apos;m constantly sharpening my craft and
              staying up to date with the latest AI tools and technology. My
              interests run deep into{" "}
              <strong className="text-white">
                AI, machine learning, neural networks and LLMs
              </strong>{" "}
              — and I&apos;ve put that curiosity to the test in{" "}
              <strong className="text-white">5+ hackathons</strong>, qualifying in
              several of them.
            </motion.p>
            <motion.ul variants={heroChild} className="mt-8 flex flex-wrap gap-3">
              <li className="flex items-center gap-2.5 rounded-full border border-line bg-panel/60 px-5 py-2.5 text-sm text-zinc-200 backdrop-blur-sm">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-aqua" />
                Open to internships
              </li>
              <li className="rounded-full border border-line bg-panel/60 px-5 py-2.5 text-sm text-zinc-200 backdrop-blur-sm">
                AI · ML · LLMs
              </li>
              <li className="rounded-full border border-line bg-panel/60 px-5 py-2.5 text-sm text-zinc-200 backdrop-blur-sm">
                Nagpur, India
              </li>
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-1 mx-auto w-full max-w-[280px] sm:max-w-sm lg:order-2 lg:max-w-md"
          >
            <Image
              src="/images/portrait.png"
              alt="Illustrated portrait of Shreyash Moon in a blue blazer"
              width={1000}
              height={1022}
              priority
              className="relative h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
            />
          </motion.div>
        </section>

        {/* Leadership */}
        <section id="leadership" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <SectionHeading kicker="Leadership experience" title="Leading teams, shipping media" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {leadership.map((item, i) => (
              <Reveal key={item.org} delay={i * 0.1}>
                <article className="h-full rounded-3xl border border-line bg-panel/80 p-7 backdrop-blur-sm transition-colors hover:border-electric/50">
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-aqua">
                    {item.period}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-white">{item.role}</h3>
                  <p className="mt-1 font-medium text-zinc-300">{item.org}</p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <SectionHeading kicker="Education" title="Where I'm studying" />
          <Reveal className="mt-12">
            <article className="rounded-3xl border border-line bg-panel/80 p-7 backdrop-blur-sm sm:p-9">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Government College of Engineering, Nagpur
                  </h3>
                  <p className="mt-2 text-zinc-300">{profile.degree}</p>
                </div>
                <p className="rounded-full border border-aqua/30 bg-aqua/10 px-4 py-1.5 font-mono text-sm font-semibold text-aqua">
                  2023 – 2027
                </p>
              </div>
            </article>
          </Reveal>
        </section>

        {/* Skills */}
        <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <SectionHeading kicker="Skills" title="Tech I build with" />
          <div className="mt-12 space-y-10">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.title} delay={gi * 0.05}>
                <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.24em] text-zinc-400">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-3 rounded-2xl border border-line bg-panel/80 py-2.5 pl-2.5 pr-4 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-electric/60"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-xl font-mono text-[13px] font-bold"
                        style={{ backgroundColor: `${skill.color}22`, color: skill.color }}
                      >
                        {skill.mark}
                      </span>
                      <span className="text-sm font-medium text-zinc-100">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <SectionHeading kicker="Projects" title="Things I've built" />
          <p className="mt-4 max-w-2xl text-zinc-400">
            Try each one live, or flip the card to see the tech stack behind it.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.name} delay={(i % 2) * 0.1}>
                <ProjectCard project={project} index={i} />
              </Reveal>
            ))}
          </div>
        </section>

        <Contact accent="developer" />

        <footer className="border-t border-line py-8 text-center font-mono text-xs text-zinc-500">
          © {new Date().getFullYear()} Shreyash Moon
        </footer>
      </main>
    </div>
  );
}