import { useMemo, useState } from 'react';
import { compareCoverage } from '../lib/staffing';

const CURRENCIES = ['USD', 'GBP', 'AUD', 'NZD', 'SGD'];

const DEFAULTS = {
  hoursToCover: '168',
  hoursPerSeat: '40',
  productivePercent: '80',
  hourlyLoadedCost: '40',
  retainedHoursPerWeek: '4',
  retainedHourlyCost: '60',
  monthlyToolCost: '500',
  transitionCost: '0',
  shadowHours: '0',
  currency: 'USD',
  period: 'year',
  shadow: false,
};

function numberValue(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatMoney(amount, currency) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

export default function CoverageCalculator() {
  const [fields, setFields] = useState(DEFAULTS);

  const onChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFields((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const result = useMemo(() => {
    const productiveFraction = numberValue(fields.productivePercent) / 100;
    try {
      const comparison = compareCoverage({
        hoursToCover: numberValue(fields.hoursToCover),
        hoursPerSeat: numberValue(fields.hoursPerSeat),
        productiveFraction,
        hourlyLoadedCost: numberValue(fields.hourlyLoadedCost),
        retainedHoursPerWeek: numberValue(fields.retainedHoursPerWeek) + (fields.shadow ? numberValue(fields.shadowHours) : 0),
        retainedHourlyCost: numberValue(fields.retainedHourlyCost),
        monthlyToolCost: numberValue(fields.monthlyToolCost),
        transitionCost: numberValue(fields.transitionCost),
        period: fields.period,
        includeTransitionInPeriod: false,
      });
      return comparison;
    } catch (err) {
      return { message: err.message };
    }
  }, [fields]);

  const inputClass = 'mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-brand-700';

  return (
    <form className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card" onSubmit={(event) => event.preventDefault()}>
      <h2 className="font-display text-2xl text-brand-700">Coverage arithmetic</h2>
      <p className="mt-3 text-sm leading-6 text-brand-600">
        Enter your own rates. The result is the in-house staffing arithmetic for the window you entered. It is not a NOC247 price and it does not calculate a saving.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-brand-700">Hours to cover each week
          <input className={inputClass} name="hoursToCover" inputMode="decimal" value={fields.hoursToCover} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">Paid hours per seat each week
          <input className={inputClass} name="hoursPerSeat" inputMode="decimal" value={fields.hoursPerSeat} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">Percent of paid hours on the queue
          <input className={inputClass} name="productivePercent" inputMode="decimal" value={fields.productivePercent} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">Loaded hourly cost
          <input className={inputClass} name="hourlyLoadedCost" inputMode="decimal" value={fields.hourlyLoadedCost} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">MSP management hours still retained each week
          <input className={inputClass} name="retainedHoursPerWeek" inputMode="decimal" value={fields.retainedHoursPerWeek} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">Loaded hourly cost of that management
          <input className={inputClass} name="retainedHourlyCost" inputMode="decimal" value={fields.retainedHourlyCost} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">Tool cost per month
          <input className={inputClass} name="monthlyToolCost" inputMode="decimal" value={fields.monthlyToolCost} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">One-off transition cost
          <input className={inputClass} name="transitionCost" inputMode="decimal" value={fields.transitionCost} onChange={onChange} />
        </label>
        <label className="text-sm font-medium text-brand-700">Currency
          <select className={inputClass} name="currency" value={fields.currency} onChange={onChange}>
            {CURRENCIES.map((currency) => <option key={currency}>{currency}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-brand-700">Period
          <select className={inputClass} name="period" value={fields.period} onChange={onChange}>
            <option value="year">Year (52 weeks)</option>
            <option value="month">Month (52/12 weeks)</option>
            <option value="week">Week</option>
          </select>
        </label>
      </div>
      <label className="mt-4 flex items-start gap-2 text-sm text-brand-700">
        <input type="checkbox" name="shadow" checked={fields.shadow} onChange={onChange} />
        <span>Include a read-only shadow period. Observation only: the desk watches and records what it would have done. It is not live coverage.</span>
      </label>
      {fields.shadow ? (
        <label className="mt-3 block text-sm font-medium text-brand-700">Your staff hours per week during that observation
          <input className={inputClass} name="shadowHours" inputMode="decimal" value={fields.shadowHours} onChange={onChange} />
        </label>
      ) : null}

      {result && result.message ? <p className="mt-4 text-sm text-red-700" role="alert">{result.message}</p> : null}

      {result && !result.message ? (
        <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/50 p-5 text-sm leading-6 text-brand-700" role="status" id="assumptions">
          <p className="font-semibold">Result, using the inputs above</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>If every paid hour sat on the queue, this window needs {result.bareFte} FTE. A 168-hour week and a 40-hour seat is 4.2 FTE.</li>
            <li>With the availability percent you entered, the same window needs {result.fte} FTE. At 80 percent, 168 / (40 x 0.8) = 5.25 FTE.</li>
            <li>Hiring only whole people would round that up to {result.wholePeopleIfRoundedUp}. Three shifts are not three people.</li>
            <li>Employment cost for the period: {formatMoney(result.employment, fields.currency)}.</li>
            <li>Retained MSP management{fields.shadow ? ', including the observation hours,' : ''}: {formatMoney(result.retained, fields.currency)}.</li>
            <li>Tools for the period: {formatMoney(result.tools, fields.currency)}.</li>
            <li>Transition cost, shown once and not turned into a saving: {formatMoney(result.transition, fields.currency)}.</li>
            <li>Period total excluding the one-off transition: {formatMoney(result.periodTotal, fields.currency)}.</li>
          </ul>
          <p className="mt-3">Excluded unless you typed them in: recruitment fees, office space, overtime premiums, attrition, and the NOC247 quote. Currency is a label. It does not convert rates.</p>
        </div>
      ) : null}
    </form>
  );
}
