interface SectionTitleProps {
  badge?: string;
  title: string;
  description?: string;
}

export function SectionTitle({
  badge,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="max-w-3xl">
      {badge && (
        <span className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-primary">
          {badge}
        </span>
      )}

      <h2 className="mt-6 text-4xl font-bold tracking-tight lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-lg text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}