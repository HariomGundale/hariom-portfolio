import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/sections/Hero";
import ProjectCard from "@/components/sections/ProjectCard";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/animation/StaggerGroup";
import { projects } from "@/data/projects";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <main>
      <Hero />

      <section className="border-t border-border-color py-20">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="~/projects"
              title="Selected work"
              description="A few things I've built while learning full-stack development — see the case study for the problem, decisions, and tradeoffs behind each one."
            />
            <Link href="/projects" className="mb-12 inline-flex items-center gap-1 text-sm text-accent hover:underline">
              View all projects <ArrowUpRight size={14} />
            </Link>
          </div>

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featured.map((project) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    </main>
  );
}