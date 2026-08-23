import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} — Control Systems Engineer with ${SITE.yearsExperience} of experience in process automation, Foxboro DCS, HMI, FAT, OTS, and process simulation.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Profile"
        title="About"
        description={`${SITE.name} is a Control Systems Engineer specializing in process automation, Foxboro DCS, HMI, OTS, and process simulation.`}
      />
      <AboutSection showHeading={false} />
      <ExpertiseSection />
    </>
  );
}
