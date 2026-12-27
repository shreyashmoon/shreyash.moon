"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Contact from "./Contact";
import Reveal from "./Reveal";
import ToolsDeck from "./ToolsDeck";
import WorkSlider from "./WorkSlider";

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

export default function DesignerProfile({ toggle }: { toggle: ReactNode }) {
  return (
    <div className="relative">
      {/* Looping video background */}
      <video
        className="fixed inset-0 z-0 h-full w-full object-cover"
        src="/videos/designer-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-black/70 via-black/60 to-black/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-sun/5 mix-blend-overlay"
      />

      {/* Blurred header holding the profile toggle (no section navbar) */}
      <header className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <div className="flex h-16 items-center px-4 sm:px-6">
          <span className="font-mono text-lg font-bold tracking-tight text-white">
            SM<span className="text-sun">.</span>
          </span>
          <div className="ml-auto">{toggle}</div>
        </div>
      </header>

      <main className="relative z-10">
        {/* About — matches the original big-type designer hero */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:pt-36">
          <motion.div variants={heroParent} initial="hidden" animate="show">
            <motion.p
              variants={heroChild}
              className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-sun"
            >
              <span aria-hidden="true" className="h-px w-8 bg-sun" />
              Graphic Designer
            </motion.p>
            <motion.h1
              variants={heroChild}
              className="mt-5 text-[13.5vw] font-extrabold uppercase leading-[0.98] tracking-tight text-zinc-100 sm:text-7xl lg:text-[6.5rem] xl:text-[7.5rem]"
            >
              <span className="block">Design that</span>
              <span className="block">
                gets <span className="text-sun">printed,</span>
              </span>
              <span className="block">posted &amp;</span>
              <span className="block">noticed.</span>
            </motion.h1>
            <motion.p variants={heroChild} className="mt-10 font-mono text-base">
              <span className="font-bold text-sun">Shreyash Moon</span>
              <span className="text-zinc-400"> · Graphic Designer</span>
            </motion.p>
            <motion.p
              variants={heroChild}
              className="mt-6 max-w-2xl leading-relaxed text-zinc-400"
            >
              I&apos;m always trying something new in design — and I deliver it on
              deadline. I coordinate closely with clients so the final design lands
              exactly as asked, with a strong attention to detail in every pixel.
              My work has been printed as{" "}
              <strong className="text-white">banners, posters and badges</strong>,
              and lives online as promotional material and Instagram posts.
              I&apos;m open to internships.
            </motion.p>
            <motion.dl
              variants={heroChild}
              className="mt-14 grid max-w-3xl grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3"
            >
              <div>
                <dt className="text-xl font-bold text-sun">Print</dt>
                <dd className="mt-1 text-sm text-zinc-400">
                  Banners · Posters · Badges
                </dd>
              </div>
              <div>
                <dt className="text-xl font-bold text-sun">Social</dt>
                <dd className="mt-1 text-sm text-zinc-400">
                  Promotional material · Instagram posts
                </dd>
              </div>
              <div>
                <dt className="text-xl font-bold text-sun">On time</dt>
                <dd className="mt-1 text-sm text-zinc-400">
                  Deadline-first, client-aligned
                </dd>
              </div>
            </motion.dl>
          </motion.div>
        </section>

        {/* Selected work slider */}
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6" aria-label="Selected design work">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.32em] text-sun">
              Selected work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Recent pieces
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <WorkSlider />
          </Reveal>
        </section>

        {/* Tools deck */}
        <section aria-label="Design tools">
          <ToolsDeck />
        </section>

        <Contact accent="designer" />

        <footer className="border-t border-line py-8 text-center font-mono text-xs text-zinc-500">
          © {new Date().getFullYear()} Shreyash Moon
        </footer>
      </main>
    </div>
  );
}
