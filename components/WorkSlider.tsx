"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { designWork, profile } from "@/data/portfolio";

/**
 * Auto-sliding design work card: advances every 3 seconds and never
 * pauses on hover. Arrows and dots allow manual navigation.
 */
export default function WorkSlider() {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 1]);

  const go = (dir: number) =>
    setIndex(([i]) => [(i + dir + designWork.length) % designWork.length, dir]);

  useEffect(() => {
    const id = window.setInterval(() => go(1), 3000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const work = designWork[index];

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border border-sun/25 bg-panel shadow-2xl shadow-black/50">
        <div className="relative aspect-[3/2] w-full">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={work.src}
              custom={direction}
              initial={{ x: direction * 90, opacity: 0, scale: 1.03 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: direction * -90, opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={work.src}
                alt={work.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover"
                priority={index === 0}
              />
            </motion.div>
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent"
          />
          <p className="absolute bottom-5 left-6 text-lg font-bold text-white drop-shadow">
            {work.title}
          </p>
          <p className="absolute bottom-5 right-6 rounded-full bg-sun px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-black">
            {work.category}
          </p>
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous design work"
          className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur transition-colors hover:bg-sun hover:text-black"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next design work"
          className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur transition-colors hover:bg-sun hover:text-black"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" role="tablist" aria-label="Design work slides">
          {designWork.map((item, i) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${item.title}`}
              onClick={() => setIndex([i, i > index ? 1 : -1])}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-sun" : "w-2 bg-zinc-600 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>

        <a
          href={profile.drive}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-sun px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#fde047]"
        >
          <svg width="18" height="18" viewBox="0 0 87.3 78" aria-hidden="true">
            <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da" />
            <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47" />
            <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l3.85-6.65c.8-1.4 1.2-2.95 1.2-4.5h-27.5l13.75 23.8c1.35-.8 2.5-1.9 3.3-3.3z" fill="#ea4335" />
            <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d" />
            <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc" />
            <path d="m73.4 26.5-13.6-23.55c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 11.55 20h27.5c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00" />
          </svg>
          See more on Google Drive
        </a>
      </div>
    </div>
  );
}
