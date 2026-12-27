"use client";

import { motion } from "framer-motion";

export type ProfileKind = "developer" | "designer";

export default function ProfileToggle({
  profile,
  onSwitch,
  disabled,
}: {
  profile: ProfileKind;
  onSwitch: (next: ProfileKind) => void;
  disabled: boolean;
}) {
  const options: { kind: ProfileKind; label: string; activeClass: string }[] = [
    { kind: "developer", label: "Developer", activeClass: "bg-electric text-white" },
    { kind: "designer", label: "Designer", activeClass: "bg-sun text-black" },
  ];

  return (
    <div
      role="tablist"
      aria-label="Switch profile"
      className="flex shrink-0 rounded-full border border-line bg-coal/85 p-1 shadow-lg shadow-black/40 backdrop-blur-md"
    >
      {options.map((opt) => {
        const active = profile === opt.kind;
        return (
          <button
            key={opt.kind}
            role="tab"
            aria-selected={active}
            disabled={disabled}
            onClick={() => onSwitch(opt.kind)}
            className={`relative rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-[13px] ${
              active ? "" : "text-zinc-400 hover:text-zinc-100"
            } disabled:cursor-wait`}
          >
            {active && (
              <motion.span
                layoutId="profile-pill"
                className={`absolute inset-0 rounded-full ${opt.activeClass}`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className={`relative z-10 ${active ? (opt.kind === "designer" ? "text-black" : "text-white") : ""}`}>
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
