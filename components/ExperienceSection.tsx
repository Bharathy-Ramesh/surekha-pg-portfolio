import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/Timeline";

export function ExperienceSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="experience" className="bg-paper-raised py-16 sm:py-20">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Career"
            title="Experience"
            description="Process Automation Engineer at Schneider Electric, Chennai, with assignments grouped by engineering focus."
          />
        ) : null}
        <div className={`${showHeading ? "mt-10" : ""} max-w-3xl`}>
          <Timeline />
        </div>
      </Container>
    </section>
  );
}
