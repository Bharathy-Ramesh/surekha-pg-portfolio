import { Container } from "@/components/Container";
import { ExpertiseCard } from "@/components/ExpertiseCard";
import { SectionHeading } from "@/components/SectionHeading";
import { expertiseAreas } from "@/data/expertise";

export function ExpertiseSection() {
  return (
    <section id="expertise" className="bg-paper-raised py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Capability"
          title="Engineering Expertise"
          description="Structured coverage of control systems, HMI, process simulation, and testing work drawn from project assignments."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {expertiseAreas.map((area, index) => (
            <ExpertiseCard
              key={area.id}
              title={area.title}
              icon={area.icon}
              items={area.items}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
