import { CurrencyIdentity } from './CurrencyIdentity';

export function RatesMobileCards({ rows, dates, bestRateBank }) {
  return (
    <div className="flex flex-col gap-4 md:hidden">
      {rows.map((row, index) => (
        <article key={`${row.code}-${row.name}-${index}`} className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4">
          <CurrencyIdentity code={row.code} name={row.name} flag={row.flag} />

          <div className="flex flex-col gap-2">
            <span className="text-body-m text-text-secondary">Лучший курс, ₽</span>
            <div className="flex items-center justify-between gap-3">
              <span className="text-subtitle-m text-text-secondary">{bestRateBank.name}</span>
              <span className="text-subtitle-l text-text-primary">{row.bestRate}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-4">
            <span className="text-body-m text-text-secondary">Курс ЦБ РФ, ₽</span>
            {dates.map((date, dateIndex) => (
              <div key={date} className="flex items-center justify-between gap-3">
                <span className="text-body-m text-text-secondary">{date}</span>
                <span className="text-body-l text-text-primary">{row.cbRates[dateIndex]}</span>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
