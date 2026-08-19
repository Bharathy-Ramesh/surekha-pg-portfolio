import type { Metadata } from "next";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description: `Process Automation Engineer at Schneider Electric, Chennai. ${SITE.name}.`,
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Career"
        title="Experience"
        description="Professional timeline at Schneider Electric, grouped by control systems, automation, HMI, and process simulation work."
      />
      <ExperienceSection showHeading={false} />
      <EducationSection />
    </>
  );
}
