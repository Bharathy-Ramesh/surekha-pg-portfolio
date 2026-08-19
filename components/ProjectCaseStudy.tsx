import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { EngineeringWorkflow } from "@/components/EngineeringWorkflow";
import { ProjectHero } from "@/components/ProjectHero";
import type { Project } from "@/data/projects";

function CaseBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-line py-8 last:border-b-0">
      <h2 className="text-lg font-semibold text-navy">{title}</h2>
      <div className="mt-3 text-sm leading-7 text-muted">{children}</div>
    </section>
  );
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <>
      <ProjectHero project={project} />
      <Container className="py-10 sm:py-14">
        <CaseBlock title="1. Project Overview">
          <p>{project.overview}</p>
        </CaseBlock>
        <CaseBlock title="2. Industry">
          <p>{project.industry}</p>
        </CaseBlock>
        <CaseBlock title="3. Role">
          <p>{project.role}</p>
        </CaseBlock>
        <CaseBlock title="4. Technologies">
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-line bg-paper-raised px-3 py-1 font-mono text-xs text-navy"
              >
                {tech}
              </li>
            ))}
          </ul>
        </CaseBlock>
        <CaseBlock title="5. Engineering Challenge">
          <p>{project.challenge}</p>
        </CaseBlock>
        <CaseBlock title="6. Responsibilities">
          <ul className="grid gap-2 sm:grid-cols-2">
            {project.responsibilities.map((item) => (
              <li key={item} className="border-l-2 border-teal pl-3 text-ink">
                {item}
              </li>
            ))}
          </ul>
        </CaseBlock>
        <CaseBlock title="7. Engineering Workflow">
          <div className="grid gap-5">
            {project.workflows.map((workflow) => (
              <EngineeringWorkflow key={workflow.title} workflow={workflow} />
            ))}
          </div>
        </CaseBlock>
        <CaseBlock title="8. Tools & Technologies">
          <p>
            {project.technologies.join(", ")}. Additional tools are not listed beyond
            the project record.
          </p>
        </CaseBlock>
        <CaseBlock title="9. Testing / Validation">
          <p>{project.testing}</p>
        </CaseBlock>
        <CaseBlock title="10. Key Contributions">
          <ul className="space-y-2">
            {project.contributions.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-blue" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CaseBlock>
        <CaseBlock title="11. Lessons / Engineering Experience">
          <p>{project.lessons}</p>
        </CaseBlock>
      </Container>
    </>
  );
}
