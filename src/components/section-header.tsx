export function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 text-center">
      <div className="mx-auto mb-4 h-1 w-12 bg-accent" />
      <h2 className="font-display text-2xl font-semibold uppercase tracking-wider text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
