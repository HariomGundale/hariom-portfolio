import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const STATUS_LABEL = { live: "Live", "in-progress": "In progress" };

export default function ProjectCard({ project }) {
  const badges = [
    project.responsive && "Responsive",
    project.backend && "Backend",
    project.database && "Database",
    project.auth && "Auth",
    project.deployment && "Deployed",
  ].filter(Boolean);

  return (
    <Card className="flex h-full flex-col transition-colors duration-200 hover:border-accent/50">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold text-foreground">
          <Link href={`/projects/${project.slug}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <Badge tone={project.status === "live" ? "success" : "default"}>
          {STATUS_LABEL[project.status]}
        </Badge>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-muted">{project.summary}</p>

      <div className="mb-6 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <Badge key={tech} tone="accent">{tech}</Badge>
        ))}
      </div>

      {badges.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2 text-xs text-muted">
          {badges.map((b) => (
            <span key={b} className="rounded border border-border-color px-2 py-1">{b}</span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center gap-5 border-t border-border-color pt-5 text-sm">
        <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1 text-accent hover:underline">
          Case study <ArrowUpRight size={14} />
        </Link>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-foreground">
          <Github size={14} /> Code
        </a>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-foreground">
            Live <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </Card>
  );
}