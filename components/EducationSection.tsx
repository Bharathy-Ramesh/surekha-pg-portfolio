import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { education } from "@/data/experience";

export function EducationSection() {
  return (
    <section id="education" className="bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Academic" title="Education" />
        <FadeIn>
          <div className="mt-10 flex flex-col gap-6 border border-line bg-paper-raised p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h3 className="text-xl font-semibold text-navy">{education.degree}</h3>
              <p className="mt-1 text-muted">{education.institution}</p>
              <p className="mt-1 font-mono text-sm text-muted">{education.period}</p>
            </div>
            <div className="border border-blue/30 bg-paper px-6 py-4 text-center">
              <p className="font-mono text-xs tracking-[0.18em] text-blue uppercase">
                CGPA
              </p>
              <p className="mt-1 text-3xl font-semibold text-navy">
                {education.cgpa}
                <span className="text-lg text-muted"> / {education.cgpaScale}</span>
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
