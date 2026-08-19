import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE } from "@/data/site";

const experienceItems = [
  "Foxboro DCS",
  "AVEVA System Platform",
  "AVEVA InTouch HMI",
  "Modbus TCP communication",
  "Control logic development",
  "Signal validation",
  "Troubleshooting",
  "System testing",
  "Operator Training Simulator development",
  "DYNSIM",
  "PRO/II",
];

const understandingItems = [
  "Process control philosophies",
  "PFDs",
  "P&IDs",
  "Heat & Mass Balance",
  "Multidisciplinary engineering execution",
];

export function AboutSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="about" className="bg-paper py-16 sm:py-20">
      <Container>
        {showHeading ? (
          <SectionHeading
          eyebrow="Profile"
          title="About"
          description={`${SITE.name} is a Control Systems Engineer with ${SITE.yearsExperience} of experience in Industrial Automation, DCS Engineering, HMI Development, Factory Acceptance Testing, and Oil & Gas projects.`}
        />
        ) : (
          <p className="max-w-2xl text-base leading-7 text-muted">
            {SITE.name} is a Control Systems Engineer with {SITE.yearsExperience} of
            experience in Industrial Automation, DCS Engineering, HMI Development,
            Factory Acceptance Testing, and Oil & Gas projects.
          </p>
        )}
        <div className={`${showHeading ? "mt-10" : "mt-8"} grid gap-6 lg:grid-cols-2`}>
          <FadeIn>
            <div className="border border-line bg-paper-raised p-6 sm:p-8">
              <h3 className="font-mono text-xs tracking-[0.18em] text-blue uppercase">
                Hands-on experience
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {experienceItems.map((item) => (
                  <li key={item} className="border-l-2 border-teal pl-3 text-sm text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="h-full border border-line bg-navy p-6 text-white sm:p-8">
              <h3 className="font-mono text-xs tracking-[0.18em] text-teal-soft uppercase">
                Engineering understanding
              </h3>
              <ul className="mt-5 space-y-4">
                {understandingItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="mt-1 h-2 w-2 shrink-0 border border-teal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
