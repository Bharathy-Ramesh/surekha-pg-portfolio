import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SkillsSection } from "@/components/SkillsSection";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Control systems, automation engineering, process engineering, simulation software, and programming skills.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technical"
        title="Skills"
        description="Categorized tools and methods. No artificial proficiency percentages."
      />
      <SkillsSection showHeading={false} />
    </>
  );
}
