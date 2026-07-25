import { buildMetadata } from "@/lib/metadata";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/sections/ProjectCard";
import { StaggerGroup, StaggerItem } from "@/components/animation/StaggerGroup";
import { projects } from "@/data/projects";

export const metadata = buildMetadata({
  title: "Projects",
  description:
    "Full-stack and frontend projects by Hariom Gundale, built with React, Next.js, and Node.js.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main className="py-20">
      <Container>
        <SectionHeading
          eyebrow="~/projects"
          title="All projects"
          description="Each project links to a short case study — the problem I was solving, the decisions I made, and what I'd improve next."
        />
        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </main>
  );
}