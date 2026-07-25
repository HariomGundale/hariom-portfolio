import { skillGroups } from "@/data/skills";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { StaggerGroup, StaggerItem } from "@/components/animation/StaggerGroup";

export default function SkillsGrid() {
  return (
    <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <StaggerItem key={group.category}>
          <Card className="h-full transition-colors duration-200 hover:border-accent/40">
            <h3 className="mb-4 font-mono text-sm text-accent">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </Card>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}