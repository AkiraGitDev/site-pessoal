type Props = {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
};

export function SectionTitle({ title, subtitle, align = "center" }: Props) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <h2 className="text-2xl font-bold">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-sm text-muted sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}
