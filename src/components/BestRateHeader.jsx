export function BestRateHeader({ bank }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-body-m text-text-secondary">Лучший курс, ₽</span>
      <div className="flex items-center gap-1">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted p-[4.444px]">
          <img className="h-full w-full object-contain" src={bank.logo} alt={bank.name} loading="lazy" />
        </span>
        <span className="text-subtitle-m text-text-primary">{bank.name}</span>
      </div>
    </div>
  );
}
