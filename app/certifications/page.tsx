import type { Metadata } from "next";
import { CertificationsSection } from "@/components/CertificationsSection";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "AVEVA PRO/II Simulation, Foxboro DCS & Triconex PLC, Aspen Plus — NPTEL, and MATLAB Fundamentals.",
};

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Credentials"
        title="Certifications"
        description="Professional certifications. Certificate files can be added under public/certificates/."
      />
      <CertificationsSection showHeading={false} />
    </>
  );
}
