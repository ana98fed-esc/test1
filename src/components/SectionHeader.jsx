export function SectionHeader({ title, description }) {
  return (
    <header className="flex flex-col gap-3">
      <h1 className="font-heading text-h3 text-text-primary">{title}</h1>
      <p className="max-w-[42rem] text-body-m text-text-secondary">{description}</p>
    </header>
  );
}
