import { Mail, MapPin } from "lucide-react";
import Card from "@/components/ui/Card";
import { siteConfig } from "@/lib/siteConfig";

export default function AvailabilityCard() {
  return (
    <Card>
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-success/40 px-3 py-1 text-xs text-success">
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
        {siteConfig.availability.label}
      </div>
      <div className="space-y-3 text-sm text-muted">
        <p className="flex items-center gap-2">
          <MapPin size={15} /> {siteConfig.location}
        </p>
        <p className="flex items-center gap-2">
          <Mail size={15} /> {siteConfig.email}
        </p>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        I usually reply within a day or two. If you're reaching out about an
        internship, feel free to include the role and timeline directly — it
        helps me respond with something useful right away.
      </p>
    </Card>
  );
}