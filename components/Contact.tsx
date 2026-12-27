import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Contact({ accent }: { accent: "developer" | "designer" }) {
  const isDev = accent === "developer";
  const primary = isDev
    ? "bg-electric text-white hover:bg-[#ff4a2d]"
    : "bg-sun text-black hover:bg-[#fde047]";
  const ghost =
    "border border-line bg-panel/70 text-zinc-100 hover:border-zinc-500";

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <Reveal>
        <p
          className={`font-mono text-xs font-semibold uppercase tracking-[0.3em] ${
            isDev ? "text-aqua" : "text-sun"
          }`}
        >
          Contact me
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let&apos;s build something worth looking at.
        </h2>
        <p className="mt-4 max-w-2xl text-zinc-400">
          I&apos;m open to internships —{" "}
          {isDev
            ? "front-end roles where I can ship useful, polished interfaces and keep learning AI tooling."
            : "design roles where posters, banners and social creatives need to land on deadline."}{" "}
          The fastest way to reach me is email:
        </p>
        <a
          href={profile.emailComposeUrl}
          target="_blank"
          rel="noreferrer"
          className={`mt-3 inline-block font-mono text-base font-semibold underline decoration-dotted underline-offset-4 sm:text-lg ${
            isDev ? "text-aqua" : "text-sun"
          }`}
        >
          {profile.email}
        </a>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={profile.emailComposeUrl}
            target="_blank"
            rel="noreferrer"
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${primary}`}
          >
            Send me an email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${ghost}`}
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${ghost}`}
          >
            GitHub
          </a>
          <a
            href={profile.resume}
            download="Shreyash_Moon_Resume.pdf"
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${ghost}`}
          >
            Download resume
          </a>
        </div>
      </Reveal>
    </section>
  );
}
