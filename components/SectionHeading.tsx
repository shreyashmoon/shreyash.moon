import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  accent = "text-aqua",
}: {
  kicker: string;
  title: string;
  accent?: string;
}) {
  return (
    <Reveal>
      <p className={`font-mono text-xs font-semibold uppercase tracking-[0.3em] ${accent}`}>
        {kicker}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-px w-24 bg-aqua opacity-60" />
    </Reveal>
  );
}
