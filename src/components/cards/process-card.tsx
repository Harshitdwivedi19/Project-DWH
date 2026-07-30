import { LucideIcon } from "lucide-react";

interface ProcessCardProps {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function ProcessCard({
  number,
  title,
  description,
  icon: Icon,
}: ProcessCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-primary/40">
      {/* Glow */}
      <div className="absolute inset-0 bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 backdrop-blur-md">
          <Icon className="h-8 w-8 text-primary" />
        </div>

        <span className="mt-6 text-sm font-semibold tracking-[0.3em] text-primary">
          {number}
        </span>

        <h3 className="mt-3 text-2xl font-bold">
          {title}
        </h3>

        <p className="mt-4 leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}