import { CertificationCard } from "@/components/CertificationCard";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { certifications } from "@/data/certifications";

export function CertificationsSection({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section id="certifications" className="bg-paper-raised py-16 sm:py-20">
      <Container>
        {showHeading ? (
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications"
            description="Listed certifications from the professional record. Certificate files can be attached later without changing the layout."
          />
        ) : null}
        <div className={`${showHeading ? "mt-10" : ""} grid gap-5 sm:grid-cols-2`}>
          {certifications.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              title={cert.title}
              issuer={cert.issuer}
              documentHref={cert.documentHref}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
