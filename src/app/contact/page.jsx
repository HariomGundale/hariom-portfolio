import { buildMetadata } from "@/lib/metadata";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/sections/ContactForm";
import AvailabilityCard from "@/components/sections/AvailabilityCard";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with Hariom Gundale about internship or collaboration opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="py-20">
      <Container>
        <SectionHeading
          eyebrow="~/contact"
          title="Let's talk"
          description="Have an internship role, project, or question in mind? Send a message below or reach me directly by email."
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-xl border border-border-color bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
          <AvailabilityCard />
        </div>
      </Container>
    </main>
  );
}