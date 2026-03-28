import { RatesDesktopTable } from './RatesDesktopTable';
import { RatesMobileCards } from './RatesMobileCards';

export function RatesTable({ rows, dates, bestRateBank }) {
  return (
    <section className="flex flex-col gap-4">
      <RatesDesktopTable rows={rows} dates={dates} bestRateBank={bestRateBank} />
      <RatesMobileCards rows={rows} dates={dates} bestRateBank={bestRateBank} />
    </section>
  );
}
