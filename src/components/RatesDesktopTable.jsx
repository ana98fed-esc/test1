import { CurrencyIdentity } from './CurrencyIdentity';
import { BestRateHeader } from './BestRateHeader';
import { TableHeaderCell } from './TableHeaderCell';
import { ValueCell } from './ValueCell';

export function RatesDesktopTable({ rows, dates, bestRateBank }) {
  return (
    <div className="hidden w-full overflow-hidden rounded-card md:flex">
      <div className="flex w-[19rem] shrink-0 flex-col">
        <TableHeaderCell rounded="rounded-tl-card">
          <span className="text-body-m text-text-secondary">Валюта</span>
        </TableHeaderCell>
        {rows.map((row, index) => (
          <div
            key={`${row.code}-${row.name}-${index}`}
            className={[
              'flex h-[4.75rem] items-center gap-3 border-b border-l border-border bg-surface px-6 py-4',
              index === rows.length - 1 ? 'rounded-bl-card' : '',
            ].join(' ')}
          >
            <CurrencyIdentity code={row.code} name={row.name} flag={row.flag} />
          </div>
        ))}
      </div>

      <div className="flex w-[11.25rem] shrink-0 flex-col">
        <TableHeaderCell>
          <BestRateHeader bank={bestRateBank} />
        </TableHeaderCell>
        {rows.map((row, index) => (
          <ValueCell
            key={`${row.code}-${row.bestRate}-${index}`}
            value={row.bestRate}
            className="text-subtitle-l"
          />
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <TableHeaderCell rounded="rounded-tr-card" align="center" compact className="border-r">
          <span className="w-full text-body-m text-text-secondary">Курс ЦБ РФ, ₽</span>
        </TableHeaderCell>
        <div className="flex min-w-0 flex-1">
          {dates.map((date, dateIndex) => (
            <div key={date} className="flex min-w-0 flex-1 flex-col">
              <TableHeaderCell
                compact
                className={dateIndex === dates.length - 1 ? 'border-r' : ''}
              >
                <span className="text-body-m text-text-primary">{date}</span>
              </TableHeaderCell>
              {rows.map((row, rowIndex) => (
                <ValueCell
                  key={`${date}-${row.code}-${rowIndex}`}
                  value={row.cbRates[dateIndex]}
                  className={dateIndex === dates.length - 1 ? 'border-r' : ''}
                  rounded={dateIndex === dates.length - 1 && rowIndex === rows.length - 1 ? 'rounded-br-card' : ''}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
