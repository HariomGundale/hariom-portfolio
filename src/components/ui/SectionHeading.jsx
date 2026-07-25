import Reveal from "@/components/animation/Reveal";

/**
 * eyebrow is rendered as a terminal-prompt-style label, e.g. "~/about" —
 * this is the site's one recurring signature motif, used sparingly.
 */
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-12">
      {eyebrow && <p className="mb-3 font-mono text-sm text-accent">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{description}</p>
      )}
    </Reveal>
  );
}