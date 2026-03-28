import { SectionHeader } from './SectionHeader';
import { RatesTable } from './RatesTable';
import { currencies, rateDates, bestRateBank } from '../data/rates';

export function CurrencyRatesSection() {
  return (
    <section className="flex justify-center px-4 py-12 md:px-6">
      <div className="flex w-full max-w-content flex-col gap-6">
        <SectionHeader
          title="Официальные курсы валют на 8 августа 2025"
          description="Официальные курсы ЦБ РФ обновляются после 15:00 по московскому времени"
        />
        <RatesTable rows={currencies} dates={rateDates} bestRateBank={bestRateBank} />
      </div>
    </section>
  );
}
