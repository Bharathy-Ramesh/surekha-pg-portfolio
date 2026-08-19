import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";
import { getProject } from "@/data/projects";

const slug = "tilenga";

export const metadata: Metadata = {
  title: "Tilenga — Oil & Gas Automation & HMI Engineering",
  description:
    "AVEVA InTouch, System Platform, Foxboro DCS, and Modbus TCP work on operator graphics, signal validation, system testing, and FAT.",
};

export default function TilengaPage() {
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
