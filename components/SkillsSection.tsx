import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillsGrid } from "@/components/SkillsGrid";

export function SkillsSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="skills" className="bg-paper py-16 sm:py-20">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Technical"
            title="Skills"
            description="Tools and engineering methods used on control, HMI, testing, and simulation assignments. Proficiency is not shown as percentages."
          />
        ) : null}
        <div className={showHeading ? "mt-10" : ""}>
          <SkillsGrid />
        </div>
      </Container>
    </section>
  );
}
