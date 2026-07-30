import { ArrowUpRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface TechnologyCardProps {
  icon: LucideIcon;
  name: string;
  description: string;
}

export default function TechnologyCard({
  icon: Icon,
  name,
  description,
}: TechnologyCardProps) {
  return (
    <div className="group rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div className="rounded-2xl bg-primary/10 p-3 transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-7 w-7 text-primary" />
        </div>

        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>

      <h3 className="mt-6 text-xl font-semibold">
        {name}
      </h3>

      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}