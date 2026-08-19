import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";
import { getProject } from "@/data/projects";

const slug = "green-bay-packaging";

export const metadata: Metadata = {
  title: "Green Bay Packaging — DCS Application Engineering",
  description:
    "Foxboro DCS application engineering for Steam and Sootblowing systems, including control logic, sequences, interlocks, alarms, and FAT preparation support.",
};

export default function GreenBayPage() {
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
