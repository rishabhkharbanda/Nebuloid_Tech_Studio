'use client'

import { useState } from 'react'

const fields = [
  'Eligible impressions', 'Cost per 1,000 impressions',
  'Additional verified actions', 'Value per action', 'Delivery costs',
]
const defaults = ['20000', '15', '60', '10', '250']
const money = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function SponsorshipCalculator() {
  const [inputs, setInputs] = useState(defaults)
  const numbers = inputs.map(Number)
  const invalid = numbers.map((value, i) =>
    !inputs[i].trim() || !Number.isFinite(value) || value < 0 || value > 100000000 ||
    ((i === 0 || i === 2) && !Number.isInteger(value))
  )
  const [views, cpm, actions, rate, costs] = numbers
  const media = views * cpm / 1000
  const incremental = actions * rate
  return (
    <section id="calculator" className="mt-14 scroll-mt-28 rounded-3xl border border-current/20 p-5 sm:p-8">
      <h2 className="text-3xl font-semibold tracking-tight">Sponsorship valuation calculator</h2>
      <p className="mt-4 max-w-3xl leading-relaxed">Replace the sample numbers with your estimates in one currency. Count additional actions only if they are excluded from the media rate.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((label,i) => (
          <label key={label} className="flex min-w-0 flex-col justify-between gap-2 font-medium">
            {label}
            <input type="number" min={0} max={100000000} step={i === 0 || i === 2 ? 1 : 'any'}
              className="w-full rounded-xl border border-current/40 bg-transparent p-3 text-base"
              value={inputs[i]} aria-invalid={invalid[i]} aria-describedby="valuation-help"
              onChange={event => {
                const value = event.target.value
                setInputs(prev => prev.map((entry,j) => i === j ? value : entry))
              }} />
          </label>
        ))}
        <button type="button" className="self-end rounded-xl border border-current/30 px-4 py-3 hover:underline" onClick={() => setInputs(defaults)}>Reset example</button>
      </div>
      <div className="mt-6 rounded-2xl bg-[#f7eaca] p-5 text-black" aria-live="polite" aria-atomic="true">
        {invalid.some(Boolean) ? <p>Enter a value between 0 and 100 million in each field. Use whole numbers for impressions and actions.</p> : <>
          <p>Estimated net value before the rights fee</p>
          <output className="my-2 block break-all text-3xl font-bold">{money.format(media + incremental - costs)}</output>
          <p className="break-words">Media {money.format(media)} + actions {money.format(incremental)} − costs {money.format(costs)}</p>
        </>}
      </div>
      <p id="valuation-help" className="mt-4 text-sm leading-relaxed">Media value equals impressions × rate per thousand ÷ 1,000. Add actions × value per action, then subtract delivery costs. A negative estimate means the proposed costs already exceed the benefits.</p>
    </section>
  )
}
