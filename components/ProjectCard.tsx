import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <FadeIn delay={index * 0.06}>
      <article className="flex h-full flex-col border border-line bg-paper-raised p-6 sm:p-7">
        <p className="font-mono text-[11px] tracking-[0.16em] text-blue uppercase">
          {project.category}
        </p>
        <h3 className="mt-3 text-xl font-semibold text-navy">{project.shortName}</h3>
        <dl className="mt-4 grid gap-2 text-sm">
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-muted">Industry</dt>
            <dd className="text-ink">{project.industry}</dd>
          </div>
          <div className="flex flex-wrap gap-x-2">
            <dt className="text-muted">Role</dt>
            <dd className="text-ink">{project.role}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-muted">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="border border-line bg-paper px-2 py-1 font-mono text-[11px] text-navy"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <p className="text-xs font-medium tracking-wide text-navy uppercase">
            Key responsibilities
          </p>
          <ul className="mt-2 space-y-1.5">
            {project.responsibilities.slice(0, 4).map((item) => (
              <li key={item} className="text-sm text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto pt-6">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-blue hover:text-blue-bright"
          >
            View Case Study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </FadeIn>
  );
}
