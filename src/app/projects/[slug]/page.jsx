import { notFound } from "next/navigation";
import { Github, ArrowUpRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { projectSchema } from "@/lib/schema";
import { projects, getProjectBySlug } from "@/data/projects";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Reveal from "@/components/animation/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

const badgeList = (project) =>
  [
    project.responsive && "Responsive",
    project.backend && "Backend",
    project.database && "Database",
    project.auth && "Auth",
    project.deployment && "Deployed",
  ].filter(Boolean);

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLd = projectSchema(project);

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
        >
          <ArrowLeft size={15} /> All projects
        </Link>

        <Reveal>
          <div className="mb-3 flex items-center gap-2">
            <Badge tone={project.status === "live" ? "success" : "default"}>
              {project.status === "live" ? "Live" : "In progress"}
            </Badge>
            {badgeList(project).map((b) => (
              <Badge key={b}>{b}</Badge>
            ))}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} tone="accent">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary">
                <Github size={16} /> View code
              </Button>
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="primary">
                  Live demo <ArrowUpRight size={16} />
                </Button>
              </a>
            )}
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal>
            <Card>
              <h2 className="mb-3 font-mono text-sm text-accent">Problem</h2>
              <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.05}>
            <Card>
              <h2 className="mb-3 font-mono text-sm text-accent">My role</h2>
              <p className="text-sm leading-relaxed text-muted">{project.myRole}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card>
              <h2 className="mb-3 font-mono text-sm text-accent">Features</h2>
              <ul className="list-inside list-disc space-y-1.5 text-sm leading-relaxed text-muted">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.15}>
            <Card>
              <h2 className="mb-3 font-mono text-sm text-accent">Challenges</h2>
              <p className="text-sm leading-relaxed text-muted">{project.challenges}</p>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-6">
          <Card className="border-accent/30">
            <h2 className="mb-3 font-mono text-sm text-accent">What I'd improve next</h2>
            <p className="text-sm leading-relaxed text-muted">
              {project.whatIWouldImprove}
            </p>
          </Card>
        </Reveal>
      </Container>
    </main>
  );
}