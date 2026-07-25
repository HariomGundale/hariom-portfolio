import { timeline } from "@/data/experience";
import Reveal from "@/components/animation/Reveal";

const TYPE_LABEL = {
  goal: "Goal",
  learning: "Learning",
  project: "Projects",
  education: "Education",
};

export default function ExperienceTimeline() {
  return (
    <div className="relative border-l border-border-color pl-8">
      {timeline.map((entry, i) => (
        <Reveal key={entry.title} delay={i * 0.08} className="relative mb-10 last:mb-0">
          <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
          <p className="mb-1 font-mono text-xs text-accent">
            {TYPE_LABEL[entry.type]} · {entry.period}
          </p>
          <h3 className="text-lg font-semibold text-foreground">{entry.title}</h3>
          <p className="mb-2 text-sm text-muted">{entry.org}</p>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">{entry.description}</p>
        </Reveal>
      ))}
    </div>
  );
}