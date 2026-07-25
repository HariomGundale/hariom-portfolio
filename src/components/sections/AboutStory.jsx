import Reveal from "@/components/animation/Reveal";

export default function AboutStory() {
  return (
    <div className="space-y-6 text-base leading-relaxed text-muted">
      <Reveal>
        <p>
          I'm a Computer Engineering student at Pimpri Chinchwad College of Engineering,
          Pune, building full-stack web applications with the MERN stack. I like owning
          things end-to-end — from designing the schema to shipping the UI — because
          that's the fastest way to actually understand why a decision made at the
          database layer shows up as a bug three components later in the frontend.
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <p>
          Most of what I've shipped so far is frontend-heavy — React apps consuming
          APIs, building UI from scratch instead of templates. Right now I'm
          deliberately closing the backend gap: building REST APIs with Node and
          Express, and getting comfortable with MongoDB so my next project has a real
          database and auth layer behind it, not just static data.
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <p>
          Alongside that, I'm working through data structures and algorithms in C++ —
          not because it's required, but because I want problem-solving speed to be a
          strength, not a gap, in interviews.
        </p>
      </Reveal>
      <Reveal delay={0.3}>
        <p>
          I'm currently looking for a Full-Stack or SDE internship where I can work on
          real production code with a team — code review, shipping constraints, and
          all — rather than another solo tutorial project.
        </p>
      </Reveal>
    </div>
  );
}