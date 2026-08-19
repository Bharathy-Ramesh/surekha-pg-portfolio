import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsSection } from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "DCS, HMI, and process simulation case studies: Green Bay Packaging, Tilenga, and Haradh.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case studies"
        title="Projects"
        description="Three assignments covering Foxboro DCS application engineering, Oil & Gas HMI/automation, and Operator Training Simulator development."
      />
      <ProjectsSection showHeading={false} />
    </>
  );
}
