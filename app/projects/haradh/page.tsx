import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";
import { getProject } from "@/data/projects";

const slug = "haradh";

export const metadata: Metadata = {
  title: "Haradh — Operator Training Simulator & Process Simulation",
  description:
    "DYNSIM, PRO/II, and Aspen Plus work for dynamic simulation, OTS development, and scenario validation.",
};

export default function HaradhPage() {
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
