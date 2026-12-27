"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1200 h-[400px]">
      <motion.div
        className="preserve-3d relative h-full w-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Front — typographic cover */}
        <article
          aria-hidden={flipped}
          className="backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-line bg-panel/85 p-7 backdrop-blur-sm"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-8 select-none font-mono text-[150px] font-bold leading-none text-electric/10"
          >
            {String(index + 1).padStart(2, "0")}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-electric"
          />
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-aqua">
            {project.tagline}
          </p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
            {project.name}
          </h3>
          <p className="relative mt-4 leading-relaxed text-zinc-400">
            {project.description}
          </p>
          <div className="mt-auto flex gap-3 pt-6">
            <a
              href={project.tryUrl}
              target="_blank"
              rel="noreferrer"
              tabIndex={flipped ? -1 : 0}
              className="rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#ff4a2d]"
            >
              Try it
            </a>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              tabIndex={flipped ? -1 : 0}
              aria-label={`Flip ${project.name} card to see tech stack`}
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-aqua hover:text-aqua"
            >
              Flip card
            </button>
          </div>
        </article>

        {/* Back — tech stack */}
        <article
          aria-hidden={!flipped}
          className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-turq/40 bg-panel p-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-aqua">
            Tech stack
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
            {project.name}
          </h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-aqua/30 bg-aqua/10 px-3.5 py-1.5 font-mono text-[13px] font-medium text-aqua"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex gap-3 pt-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              tabIndex={flipped ? 0 : -1}
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              tabIndex={flipped ? 0 : -1}
              aria-label={`Flip ${project.name} card back`}
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-aqua hover:text-aqua"
            >
              Flip back
            </button>
          </div>
        </article>
      </motion.div>
    </div>
  );
}
