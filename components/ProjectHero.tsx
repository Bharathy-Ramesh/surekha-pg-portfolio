import type { Project } from "@/data/projects";

export function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-28 pb-14 sm:pt-32 sm:pb-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-[0.2em] text-teal-soft uppercase">
          {project.category}
        </p>
        <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {project.title}
        </h1>
        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-white/50">Industry</dt>
            <dd className="mt-1 text-white">{project.industry}</dd>
          </div>
          <div>
            <dt className="text-white/50">Role</dt>
            <dd className="mt-1 text-white">{project.role}</dd>
          </div>
          <div>
            <dt className="text-white/50">Technologies</dt>
            <dd className="mt-1 text-white">{project.technologies.join(" · ")}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
