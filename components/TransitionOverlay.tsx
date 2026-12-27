"use client";

import { motion } from "framer-motion";
import type { ProfileKind } from "./ProfileToggle";

/**
 * 2.5s line-switching scene-cut, matching the original preview:
 * thin lines/rules sweep across a darkened frame while the incoming
 * profile name sits in a small bordered box at the centre. The
 * profile swaps underneath at the midpoint.
 *
 * Smoothness notes: every animated property is transform/opacity
 * (GPU-composited), lines ripple outward from the centre with a
 * soft stagger instead of snapping in bands, easing is a single
 * gentle cubic curve, and a soft glow band glides across so the
 * eye reads one continuous sweep rather than steps.
 */
export default function TransitionOverlay({ target }: { target: ProfileKind }) {
  const toDesigner = target === "designer";
  const accent = toDesigner ? "#facc15" : "#e73213";
  const accentSoft = toDesigner ? "#eab308" : "#9dbeb7";
  const lines = 28;
  const ease = [0.65, 0, 0.35, 1] as const;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Darkened frame the lines cut across — fades in and out gently */}
      <motion.div
        className="absolute inset-0 bg-[#060a10] will-change-[opacity]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.94, 0.94, 0] }}
        transition={{ duration: 2.5, times: [0, 0.4, 0.6, 1], ease: "easeInOut" }}
      />

      {/* Soft glow band gliding across, tying the sweep together.
          Designer-bound only — the Developer side uses solid colours. */}
      {toDesigner && (
        <motion.div
          className="absolute inset-y-0 w-1/3 will-change-transform"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}14, transparent)`,
          }}
          initial={{ x: "-120%" }}
          animate={{ x: ["-120%", "320%"] }}
          transition={{ duration: 2.5, ease }}
        />
      )}

      {/* Thin sweeping rules, rippling outward from the centre */}
      {Array.from({ length: lines }).map((_, i) => {
        const fromLeft = i % 2 === 0;
        const thick = i % 5 === 2;
        const distanceFromCentre = Math.abs(i - (lines - 1) / 2);
        return (
          <motion.div
            key={i}
            className="absolute left-0 w-full will-change-transform"
            style={{
              top: `${((i + 0.5) * 100) / lines}%`,
              height: thick ? 4 : 2,
              // Solid vermilion/sage lines into Developer; the
              // Designer-bound sweep keeps its soft gradient.
              background: toDesigner
                ? `linear-gradient(${fromLeft ? "90deg" : "270deg"}, transparent 0%, ${
                    i % 3 === 0 ? accentSoft : accent
                  } 45%, ${accent} 72%, transparent 100%)`
                : i % 3 === 0
                  ? accentSoft
                  : accent,
              transformOrigin: fromLeft ? "left" : "right",
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: [0, 1, 1, 0],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 2.5,
              times: [0, 0.44, 0.56, 1],
              delay: distanceFromCentre * 0.012,
              ease,
            }}
          />
        );
      })}

      {/* Incoming profile name in a small box, like the original */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="flex items-center gap-3 rounded-md border bg-black/85 px-5 py-3 backdrop-blur-sm will-change-transform"
          style={{ borderColor: `${accent}99`, boxShadow: `0 0 32px ${accent}33` }}
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.94, 1, 1, 0.97],
            y: [10, 0, 0, -8],
          }}
          transition={{ duration: 2.5, times: [0, 0.36, 0.64, 1], ease }}
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
          />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.32em] text-white sm:text-sm">
            {toDesigner ? "Graphic Designer" : "Front-End Developer"}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
