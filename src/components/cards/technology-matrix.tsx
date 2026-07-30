
import { LucideIcon } from "lucide-react";
import { LiquidGlass } from "@/components/ui/liquid-glass";

interface Technology {
  name: string;
  icon: LucideIcon;
}

interface TechnologyMatrixProps {
  title: string;
  technologies: Technology[];
}

export default function TechnologyMatrix({
  title,
  technologies,
}: TechnologyMatrixProps) {
  return (
    <section className="space-y-8">
      {/* Heading */}
      <div className="flex flex-col items-center">
        <h3 className="text-2xl font-bold tracking-wide">
          {title}
        </h3>

        <div className="mt-3 h-1 w-20 rounded-full bg-primary" />
      </div>

      {/* Technology Grid */}
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 [perspective:1200px]">
        {technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <LiquidGlass
              key={tech.name}
              className="p-6"
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className="relative flex h-12 w-12 items-center justify-center">
                  {/* Soft Glow */}
                  <div className="absolute inset-0 rounded-full bg-primary/10 blur-lg" />

                  {/* Floating Icon */}
                  <div className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
  <Icon className="h-6 w-6 text-[#F5F2E8]" />
</div>
                </div>

                {/* Name */}
                <span className="text-base font-semibold text-white">
                  {tech.name}
                </span>
              </div>
            </LiquidGlass>
          );
        })}
      </div>
    </section>
  );
}