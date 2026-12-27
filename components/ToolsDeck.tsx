"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { designTools } from "@/data/portfolio";

function LevelLines({ level }: { level: number }) {
  return (
    <div
      className="flex gap-1.5"
      role="img"
      aria-label={`Skill level ${level} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, level - i)) * 100;
        return (
          <span
            key={i}
            className="h-1.5 w-9 overflow-hidden rounded-full bg-zinc-700/70"
          >
            <span
              className="block h-full rounded-full bg-sun"
              style={{ width: `${fill}%` }}
            />
          </span>
        );
      })}
    </div>
  );
}

function ToolCard({
  tool,
  index,
  progress,
}: {
  tool: (typeof designTools)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  // Card 0 starts in place; cards 1 and 2 slide up and stack on top.
  const start = index === 0 ? 0 : index === 1 ? 0.28 : 0.6;
  const end = index === 0 ? 0.28 : index === 1 ? 0.6 : 0.92;
  const y = useTransform(
    progress,
    [start, end],
    index === 0 ? [0, -14] : [560, index * -14]
  );
  const rotate = useTransform(
    progress,
    [start, end],
    index === 0 ? [-5, -7] : [8, index === 1 ? 3 : -2]
  );
  const scale = useTransform(progress, [start, end], [index === 0 ? 1 : 0.94, 1]);

  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ zIndex: index + 1 }}
    >
    <motion.article
      style={{ y, rotate, scale }}
      className="pointer-events-auto flex h-[380px] w-[min(84vw,340px)] flex-col rounded-[2rem] border border-sun/25 bg-panel p-8 shadow-2xl shadow-black/60"
    >
      <Image
        src={tool.logo}
        alt={`${tool.name} logo`}
        width={80}
        height={80}
        className="h-20 w-20 rounded-3xl object-contain"
      />
      <h3 className="mt-7 text-2xl font-bold text-white">{tool.name}</h3>
      <p className="mt-3 leading-relaxed text-zinc-400">{tool.blurb}</p>
      <div className="mt-auto">
        <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
          Level · {tool.level}/5
        </p>
        <LevelLines level={tool.level} />
      </div>
    </motion.article>
    </div>
  );
}

/**
 * Pinned scroll sequence: the section stays fixed while the three
 * tool cards stack into a deck, kept clear at all times.
 */
export default function ToolsDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const headingOpacity = useTransform(scrollYProgress, [0, 0.18], [0.25, 1]);

  return (
    <div ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4">
        <motion.div
          style={{ opacity: headingOpacity }}
          className="mb-4 text-center"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.32em] text-sun">
            My tools
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The deck I design with
          </h2>
        </motion.div>

        <div className="relative h-[420px] w-full max-w-lg">
          {designTools.map((tool, i) => (
            <ToolCard key={tool.name} tool={tool} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </div>
  );
}
