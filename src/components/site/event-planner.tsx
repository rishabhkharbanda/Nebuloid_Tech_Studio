'use client'

import { useSyncExternalStore, useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import { tasks } from '@/lib/event-planners'
import { portraitCapacity } from '@/lib/portrait-capacity'

type Field = [string, number, number?, number?, boolean?]
const fields: Record<string, Field[]> = {
  'ai-photo-booth-processing-capacity-calculator': [
    ['Portraits expected in peak window', 120, 1, 10000000, true],
    ['Peak window (minutes)', 60, 1, 1440],
    ['Seconds per render (measured)', 45, 1, 3600],
    ['Current concurrent processing slots', 2, 1, 10000, true],
    ['Target utilisation (%)', 80, 1, 100],
  ],
  'exhibition-stall-cost-calculator': [
    ["Width (m)", 6, 0.01, 1000],
    ["Depth (m)", 3, 0.01, 1000],
    ["Space rate per m²", 200],
    ["Build rate per m²", 300],
    ["Power and venue services", 900],
    ["Freight and handling", 450],
  ],
  'event-budget-calculator': [
    ["Guests", 200, 1, 10000000, true],
    ["Cost per guest", 40],
    ["Venue", 5000],
    ["Production", 3000],
    ["Other fixed costs", 1000],
    ["Reserve (%)", 10, 0, 100],
  ],
  'led-video-wall-calculator': [
    ["Minimum width (m)", 4.8, 0.01, 100],
    ["Minimum height (m)", 2.7, 0.01, 100],
    ["Cabinet width (mm)", 500, 10, 5000, true],
    ["Cabinet height (mm)", 500, 10, 5000, true],
    ["Pixels across one cabinet", 192, 1, 20000, true],
    ["Pixels down one cabinet", 192, 1, 20000, true],
  ],
  'exhibition-space-calculator': [
    ["Demo stations", 3, 0, 10000, true],
    ["Area per station (m²)", 4, 0, 10000],
    ["Meeting area (m²)", 8],
    ["Storage (m²)", 4],
    ["Circulation share (%)", 25, 0, 99],
    ["Booked area (m²)", 30],
  ],
  'event-carbon-footprint-calculator': [
    ["Total return travel (passenger-km)", 2000],
    ["Travel factor (kg CO₂e per passenger-km)", 0.1, 0, 100],
    ["Electricity used (kWh)", 500],
    ["Grid factor (kg CO₂e per kWh)", 0.4, 0, 100],
  ],
  'event-attendance-calculator': [
    ["Registrations", 500, 0, 10000000, true],
    ["Cancellations", 20, 0, 10000000, true],
    ["Expected no-shows (%)", 15, 0, 100],
    ["Walk-ins", 12, 0, 10000000, true],
    ["Confirmed guest limit", 450, 1, 10000000, true],
  ],
  'trade-show-lead-value-calculator': [
    ["Unique leads", 200, 1, 10000000, true],
    ["Qualified leads (%)", 25, 0, 100],
    ["Close rate among qualified leads (%)", 20, 0, 100],
    ["Average deal revenue", 3000],
    ["Gross margin (%)", 40, 0, 100],
    ["Total show cost", 8000],
  ],
  'event-technology-cost-calculator': [
    ["Software and setup", 1500],
    ["Equipment per day", 600],
    ["Rental days", 3, 0, 365, true],
    ["Crew per day", 350],
    ["Staffed days", 2, 0, 365, true],
    ["Attendee licences", 250, 0, 10000000, true],
    ["Cost per licence", 2],
  ],

  'event-roi-calculator': [
    ['Total event cost', 10000, 0.01], ['Attributed sales', 30000], ['Gross margin (%)', 40, 0, 100],
  ],
  'ai-photo-booth-cost-calculator': [
    ['Show days', 2, 1, 365, true], ['Equipment per day', 500], ['Crew per day', 150],
    ['Setup and travel', 200], ['Total photos', 400, 0, 10000000, true], ['Fee per photo', 0.25],
  ],
  'exhibition-booth-engagement-calculator': [
    ['Unique visitors', 600, 1, 100000000, true], ['Unique participants', 180, 0, 100000000, true],
    ['Participants requesting follow-up', 36, 0, 100000000, true],
  ],
  'event-registration-staffing-calculator': [
    ['Peak arrivals', 300, 1, 10000000, true], ['Arrival window (minutes)', 30, 1, 1440],
    ['Seconds per guest', 20, 1, 3600], ['Target utilisation (%)', 80, 1, 100],
    ['Extra help desk staff', 1, 0, 100000, true],
  ],
}
const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const percent = (n: number) => format.format(n * 100) + '%'
const button = 'inline-flex items-center justify-center gap-2 rounded-full border border-current/30 px-5 py-3 text-sm font-semibold hover:underline focus-visible:outline-offset-4'
const input = 'mt-2 block w-full min-w-0 rounded-xl border border-current/25 bg-transparent px-4 py-3 text-base tabular-nums focus:outline-2 focus:outline-[#d4af37]'
type Rows = string[][]

function download(name: string, rows: Rows) {
  const csv = rows.map(row => row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.download = name + '.csv'
  link.href = url
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}

function Results({ rows, error }: { rows: Rows; error?: string }) {
  return (
    <div aria-live="polite" className="min-w-0 rounded-2xl bg-[#d4af37] p-6 text-black sm:p-8">
      {error ? <p className="font-semibold">{error}</p> : rows.map(([label, value], i) => (
        <div key={label} className={i ? 'mt-5 border-t border-black/25 pt-4' : ''}>
          <p className="text-sm font-medium">{label}</p>
          <p className={'mt-1 font-semibold tracking-tight tabular-nums [overflow-wrap:anywhere] ' + (i ? 'text-2xl' : 'text-4xl')}>{value}</p>
        </div>
      ))}
    </div>
  )
}

function Actions({ reset, data, slug }: { reset: () => void; data: Rows; slug: string }) {
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <button type="button" className={button} onClick={() => download(slug, data)} disabled={!data.length}>
        <Download size={16} aria-hidden /> Download CSV
      </button>
      <button type="button" className={button} onClick={reset}><RotateCcw size={16} aria-hidden /> Reset</button>
    </div>
  )
}

function Calculator({ slug }: { slug: string }) {
  const schema = fields[slug]
  const defaults = schema.map(field => String(field[1]))
  const [values, setValues] = useState(defaults)
  const [currency, setCurrency] = useState('USD')
  const financial = slug === 'event-roi-calculator' || [
    'ai-photo-booth-cost-calculator', 'exhibition-stall-cost-calculator', 'event-budget-calculator',
    'trade-show-lead-value-calculator', 'event-technology-cost-calculator',
  ].includes(slug)
  const cash = (n: number) => currency + ' ' + format.format(n)
  const [a,b,c,d,e,f,g] = values.map(Number)
  const invalid = schema.findIndex(([, , min = 0, max = 1000000000, integer], i) => {
    const n = Number(values[i])
    return !values[i].trim() || !Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))
  })
  let error = ''
  let rows: Rows = []
  if (invalid >= 0) {
    const [label, , min = 0, max = 1000000000, integer] = schema[invalid]
    error = label + ' requires a ' + (integer ? 'whole ' : '') + 'number from ' + min + ' to ' + max + '.'
  } else if (slug === 'ai-photo-booth-processing-capacity-calculator') {
    const result = portraitCapacity(a,b,c,d,e)
    rows = [['Required concurrent processing slots', format.format(result.requiredSlots)],
      ['Current modelled capacity in peak window', format.format(result.capacity)+' portraits'],
      ['Modelled portrait shortfall', format.format(result.shortfall)],
      ['Additional slots needed', format.format(result.additionalSlots)]]
  } else if (slug === 'event-roi-calculator') {
    const net = b * c / 100 - a
    rows = [['Event ROI', percent(net/a)], ['Profit after event cost', cash(net)], ['Break-even sales', c ? cash(a*100/c) : 'No break-even at 0% margin']]
  } else if (slug === 'ai-photo-booth-cost-calculator') {
    const total = a*(b+c)+d+e*f
    rows = [['Estimated total before tax', cash(total)], ['Average per photo', e ? cash(total/e) : 'No photos'], ['Daily costs over the show', cash(a*(b+c))]]
  } else if (slug === 'exhibition-booth-engagement-calculator') {
    if (b > a || c > b) error = 'Participants cannot exceed visitors, and requests cannot exceed participants.'
    else rows = [['Engagement', percent(b/a)], ['Follow-up among participants', b ? percent(c/b) : 'No participants'], ['Visitors requesting follow-up', percent(c/a)]]
  } else if (slug === 'exhibition-stall-cost-calculator') {
    const area = a*b
    const total = area*(c+d)+e+f
    rows = [['Estimate before tax', cash(total)], ['Footprint', format.format(area)+' m²'], ['Cost per m²', cash(total/area)]]
  } else if (slug === 'event-budget-calculator') {
    const subtotal = a*b+c+d+e
    const reserve = subtotal*f/100
    rows = [['Budget with reserve', cash(subtotal+reserve)], ['Subtotal', cash(subtotal)], ['Reserve', cash(reserve)], ['Cost per guest', cash((subtotal+reserve)/a)]]
  } else if (slug === 'led-video-wall-calculator') {
    const across = Math.ceil(Number((1000*a/c).toFixed(10)))
    const down = Math.ceil(Number((1000*b/d).toFixed(10)))
    rows = [['LED cabinets', format.format(across*down)], ['Columns × rows', across+' × '+down],
      ['Assembled width × height', (across*c/1000)+' × '+(down*d/1000)+' m'],
      ['Content canvas (pixels)', (across*e)+' × '+(down*f)]]
  } else if (slug === 'exhibition-space-calculator') {
    const area = (a*b+c+d)*100/(100-e)
    const delta = Number((area-f).toFixed(8))
    const sqm = (n: number) => format.format(n)+' m²'
    rows = [['Required floor area', sqm(area)], ['Circulation allowance', sqm(area*e/100)],
      [delta>0?'Extra space needed':'Space remaining', sqm(Math.abs(delta))]]
  } else if (slug === 'event-carbon-footprint-calculator') {
    const kg = (n: number) => format.format(n)+' kg CO₂e'
    rows = [['Travel and electricity only', kg(a*b+c*d)], ['Travel', kg(a*b)], ['Electricity', kg(c*d)]]
  } else if (slug === 'event-attendance-calculator') {
    if (b>a) error = 'Cancellations cannot exceed registrations.'
    else {
      const registered = Math.ceil(Number(((a-b)*(100-c)/100).toFixed(7)))
      const total = registered+d
      rows = [['Expected attendance', format.format(total)], ['Registered guests expected', format.format(registered)],
        [total>e?'Over confirmed limit':'Places remaining', format.format(Math.abs(total-e))]]
    }
  } else if (slug === 'trade-show-lead-value-calculator') {
    const winRate = b*c/10000
    const value = winRate*d*e/100
    rows = [['Expected gross profit per lead', cash(value)], ['Cost per lead', cash(f/a)],
      ['Expected deals', format.format(a*winRate)], ['Expected profit after show costs', cash(a*value-f)]]
  } else if (slug === 'event-technology-cost-calculator') {
    const total = a+b*c+d*e+f*g
    rows = [['Technology estimate', cash(total)], ['Equipment and crew', cash(b*c+d*e)], ['Licences', cash(f*g)], ['One extra staffed rental day', cash(b+d)]]
  } else {
    const desks = Math.ceil(a*c*100/(b*60*d))
    rows = [['Staff required', String(desks+e)], ['Staffed check-in desks', String(desks)], ['Additional help staff', String(e)]]
  }
  return (
    <>
      <div className="grid items-start gap-7 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0">
          <p className="mb-5 text-sm opacity-80">Replace the example values with your own.{slug === 'ai-photo-booth-processing-capacity-calculator' && ' Use the time per render measured under comparable load. These outputs estimate steady-flow capacity, not guest waiting time.'}{slug === 'event-carbon-footprint-calculator' && ' The factors shown are hypothetical. Enter verified factors for your region and travel mode.'}{financial && ' Currency changes the label only. These figures are not a quote.'}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            {financial && <label className="text-sm font-medium sm:col-span-2">Currency
              <select className={input} value={currency} onChange={ev=>setCurrency(ev.target.value)}>
                {['USD','INR','AED'].map(code=><option className="bg-white text-black" key={code}>{code}</option>)}
              </select>
            </label>}
            {schema.map(([label, , min=0, max=1000000000, integer], i) => (
              <label key={label} className="flex min-w-0 flex-col justify-end text-sm font-medium">{label}
                <input className={input} type="number" inputMode={integer?'numeric':'decimal'} min={min} max={max}
                  step={integer?1:'any'} value={values[i]} aria-invalid={invalid===i}
                  onChange={ev=>setValues(values.map((v,j)=>i===j?ev.target.value:v))}/>
              </label>
            ))}
          </div>
        </div>
        <Results rows={rows} error={error}/>
      </div>
      <Actions slug={slug} reset={()=>{setValues(defaults); setCurrency('USD')}} data={error?[]:[
        ['Input','Value'], ...(financial?[['Currency',currency]]:[]), ...schema.map(([label],i)=>[label,values[i]]), ['Result','Value'], ...rows,
      ]}/>
    </>
  )
}

function subscribe(listener: () => void) {
  window.addEventListener('storage', listener)
  window.addEventListener('nebuloid-progress', listener)
  return () => {
    window.removeEventListener('storage', listener)
    window.removeEventListener('nebuloid-progress', listener)
  }
}

function Checklist({ slug }: { slug: string }) {
  const [temporary, setTemporary] = useState<number[] | null>(null)
  const saved = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(slug) || '[]' } catch { return null }
  }, () => '[]')
  const local = temporary === null && saved !== null
  let done = temporary ?? []
  if (saved && local) {
    try {
      const values = JSON.parse(saved)
      if (Array.isArray(values)) done = tasks.map((_,i)=>i).filter(i=>values.includes(i))
    } catch { /* Ignore invalid stored state. */ }
  }
  function update(next: number[]) {
    try {
      localStorage.setItem(slug,JSON.stringify(next))
      setTemporary(null)
      window.dispatchEvent(new Event('nebuloid-progress'))
    } catch { setTemporary(next) }
  }
  return (
    <>
      <p aria-live="polite" className="font-semibold">{done.length} of {tasks.length} complete</p>
      <progress className="my-4 w-full accent-[#d4af37]" max={tasks.length} value={done.length}/>
      {!local && <p>Browser storage unavailable. Download your progress before leaving.</p>}
      {tasks.map(([stage,task],i)=>(
        <label key={task} className="flex items-start gap-4 border-b border-current/15 py-4">
          <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[#d4af37]" checked={done.includes(i)}
            onChange={ev=>update(ev.target.checked?[...done,i]:done.filter(n=>n!==i))}/>
          <span><span className="mb-1 block text-xs font-medium uppercase tracking-wider opacity-75">{stage}</span>{task}</span>
        </label>
      ))}
      <Actions slug={slug} reset={()=>{if (!done.length || window.confirm('Clear checklist progress?')) update([])}}
        data={ [['Stage','Task','Status','Owner','Due date'],...tasks.map(([s,t],i)=>[s,t,done.includes(i)?'Done':'Open','',''])] }/>
    </>
  )
}

const blank = () => Array.from({length:10},()=>({time:'',failed:false,retry:false}))

function Trial({slug}: {slug:string}) {
  const [tests,setTests] = useState(blank)
  const bad = tests.some(t=>!t.failed && t.time!=='' && !(Number(t.time)>=0.01 && Number(t.time)<=86400))
  const times = tests.filter(t=>!t.failed && t.time!=='').map(t=>Number(t.time)).sort((a,b)=>a-b)
  const n = times.length
  const count = n + tests.filter(t=>t.failed).length
  const median = (times[Math.floor(n/2)] + times[Math.floor((n-1)/2)])/2
  const rows = [['Delivery rate',count?percent(n/count):'No trials yet'],['Recorded attempts',count+' of 10'],
    ['Median wait',n?format.format(median)+' s':'—'],['Slowest delivery',n?format.format(times[n-1])+' s':'—']]
  function change(i:number, patch: Partial<typeof tests[number]>) {
    setTests(tests.map((t,j)=>j===i?{...t,...patch}:t))
  }
  return (
    <>
      <div className="grid items-start gap-7 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="mb-4 text-sm">Leave unused rows blank. Save the sheet before resetting for another supplier.</p>
          {tests.map((t,i)=>(
            <fieldset key={i} className="mb-3 flex flex-wrap items-center gap-3 border-b border-current/15 pb-3 text-sm">
              <legend className="font-semibold">Portrait {i+1}</legend>
              <label>Seconds<input type="number" min="0.01" step="any" max="86400" className="ml-2 w-24 rounded-lg border border-current/25 bg-transparent p-2" value={t.time}
                disabled={t.failed} onChange={ev=>change(i,{time:ev.target.value})}/></label>
              <label><input type="checkbox" checked={t.retry} onChange={ev=>change(i,{retry:ev.target.checked})}/> Retried</label>
              <label><input type="checkbox" checked={t.failed} onChange={ev=>change(i,{failed:ev.target.checked,time:''})}/> Failed</label>
            </fieldset>
          ))}
        </div>
        <Results rows={rows} error={bad?'Enter a time of at least 0.01 and up to 86,400 seconds.':undefined}/>
      </div>
      <Actions slug={slug} reset={()=>{if (!count || window.confirm('Reset all trials?')) setTests(blank())}}
        data={bad?[]:[['Portrait','Seconds','Retried','Status'],...tests.map((t,i)=>[String(i+1),t.time,t.retry?'Yes':'No',t.failed?'Failed':t.time?'Delivered':'Pending']),...rows]}/>
    </>
  )
}

export function EventPlanner({slug}:{slug:string}) {
  if (slug==='exhibition-planning-checklist') return <Checklist slug={slug}/>
  if (slug==='ai-photo-booth-test-sheet') return <Trial slug={slug}/>
  return <Calculator key={slug} slug={slug}/>
}
