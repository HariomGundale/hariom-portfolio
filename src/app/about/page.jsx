import { buildMetadata } from "@/lib/metadata";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AboutStory from "@/components/sections/AboutStory";
import SkillsGrid from "@/components/sections/SkillsGrid";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Hariom Gundale is a Computer Engineering student and Full-Stack Developer building with the MERN stack, currently seeking an internship.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="py-20">
      <Container>
        <SectionHeading eyebrow="~/about" title="About me" />
        <div className="max-w-2xl">
          <AboutStory />
        </div>
      </Container>

      <Container className="mt-20">
        <SectionHeading eyebrow="~/skills" title="Skills" />
        <SkillsGrid />
      </Container>

      <Container className="mt-20">
        <SectionHeading eyebrow="~/timeline" title="Experience & education" />
        <ExperienceTimeline />
      </Container>
    </main>
  );
}