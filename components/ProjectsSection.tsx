import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export function ProjectsSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="projects" className="bg-paper py-16 sm:py-20">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Case studies"
            title="Projects"
            description="Selected assignments in DCS application engineering, Oil & Gas HMI/automation, and Operator Training Simulator development."
          />
        ) : null}
        <div className={`${showHeading ? "mt-10" : ""} grid gap-5 lg:grid-cols-3`}>
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
