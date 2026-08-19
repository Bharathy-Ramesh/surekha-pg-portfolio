import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { EngineeringBackground } from "@/components/EngineeringBackground";
import { SITE, TECH_STRIP } from "@/data/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-28 pb-20 sm:pt-32 sm:pb-28">
      <EngineeringBackground />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-[0.28em] text-teal-soft uppercase">
          {SITE.nameDisplay}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {SITE.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80 sm:text-xl">
          {SITE.positioningDot}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
          {SITE.heroSummary}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 bg-blue px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-bright"
          >
            Explore Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={SITE.resumePath}
            download={SITE.resumeDownloadName}
            className="inline-flex items-center justify-center gap-2 border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
            Platforms & tools
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {TECH_STRIP.map((item) => (
              <li
                key={item}
                className="border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
