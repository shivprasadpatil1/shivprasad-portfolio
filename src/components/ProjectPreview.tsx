/*
  Original CSS/SVG mock previews drawn for each product.
  They are illustrations of the real UI ideas — not screenshots —
  so no external images are hotlinked and nothing can break.
  Decorative: the surrounding figure carries the accessible label.
*/

import type { ReactNode } from 'react'
import type { ProjectPreviewKind } from '../data/portfolio'

interface BrowserFrameProps {
  title: string
  children: ReactNode
}

function BrowserFrame({ title, children }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-cream/15 bg-[#211d15] shadow-[0_30px_70px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#c75b27]" />
        <span className="h-2.5 w-2.5 rounded-full bg-cream/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-cream/30" />
        <span className="ml-3 truncate font-mono text-[0.68rem] tracking-wider text-cream/55">
          {title}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}

function StayNestPreview() {
  const beds: Array<[string, boolean]> = [
    ['A1', true], ['A2', true], ['A3', false], ['A4', true],
    ['B1', true], ['B2', false], ['B3', true], ['B4', true],
    ['C1', false], ['C2', true], ['C3', true], ['C4', false],
  ]
  return (
    <BrowserFrame title="staynest — owner dashboard">
      <div className="grid grid-cols-[3.2rem_1fr] gap-4 sm:grid-cols-[5.5rem_1fr]">
        <div className="space-y-2.5 pt-1">
          {['Rooms', 'Tenants', 'Billing', 'Reports'].map((item, i) => (
            <div
              key={item}
              className={`rounded-lg px-2 py-2 text-[0.62rem] font-medium sm:text-[0.7rem] ${
                i === 0 ? 'bg-accent text-white' : 'bg-cream/8 text-cream/65'
              }`}
            >
              {item}
            </div>
          ))}
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-display text-base font-semibold text-cream sm:text-lg">Bed occupancy</p>
            <p className="font-mono text-[0.65rem] text-cream/55">8 / 12 occupied</p>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {beds.map(([bed, occupied]) => (
              <div
                key={bed}
                className={`rounded-lg px-1 py-2.5 text-center font-mono text-[0.65rem] font-semibold ${
                  occupied ? 'bg-moss text-cream' : 'border border-dashed border-cream/35 text-cream/60'
                }`}
              >
                {bed}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream/8 px-3.5 py-3">
            <span className="text-[0.72rem] text-cream/75">Rent billing · pro-rata + late fee</span>
            <span className="rounded-full bg-accent px-2.5 py-1 text-[0.65rem] font-semibold text-white">
              Receipt PDF
            </span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

function QuickComparePreview() {
  const rows = [
    { item: 'Amul Milk 500ml', blinkit: 27, zepto: 25 },
    { item: 'Brown Bread 400g', blinkit: 45, zepto: 48 },
    { item: 'Eggs (12 pc)', blinkit: 84, zepto: 79 },
  ]
  return (
    <BrowserFrame title="quickcompare — price comparison">
      <div className="rounded-xl bg-cream/8 px-3.5 py-2.5 font-mono text-[0.7rem] text-cream/60">
        Search product… <span className="text-cream">milk, bread, eggs</span>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-center gap-x-3 gap-y-2.5 text-[0.72rem] sm:gap-x-5 sm:text-[0.8rem]">
        <span className="font-mono text-[0.62rem] tracking-[0.18em] text-cream/50 uppercase">Product</span>
        <span className="text-center font-mono text-[0.62rem] tracking-[0.18em] text-cream/50 uppercase">
          Blinkit
        </span>
        <span className="text-center font-mono text-[0.62rem] tracking-[0.18em] text-cream/50 uppercase">
          Zepto
        </span>
        {rows.map((row) => {
          const blinkitCheaper = row.blinkit < row.zepto
          return [
            <span key={`${row.item}-name`} className="truncate font-medium text-cream">
              {row.item}
            </span>,
            <span
              key={`${row.item}-b`}
              className={`rounded-lg px-2.5 py-1.5 text-center font-mono font-semibold ${
                blinkitCheaper ? 'bg-moss text-cream' : 'bg-cream/8 text-cream/70'
              }`}
            >
              ₹{row.blinkit}
              {blinkitCheaper ? ' ✓' : ''}
            </span>,
            <span
              key={`${row.item}-z`}
              className={`rounded-lg px-2.5 py-1.5 text-center font-mono font-semibold ${
                !blinkitCheaper ? 'bg-moss text-cream' : 'bg-cream/8 text-cream/70'
              }`}
            >
              ₹{row.zepto}
              {!blinkitCheaper ? ' ✓' : ''}
            </span>,
          ]
        })}
      </div>
      <p className="mt-4 text-[0.7rem] text-cream/55">
        Illustrative sample prices · cheaper option highlighted
      </p>
    </BrowserFrame>
  )
}

interface DonutSegment {
  value: number
  color: string
}

interface DonutProps {
  segments: DonutSegment[]
  label: string
}

function Donut({ segments, label }: DonutProps) {
  const radius = 30
  const circumference = 2 * Math.PI * radius
  let offset = 0
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
        <circle cx="42" cy="42" r={radius} fill="none" stroke="rgba(246,241,229,0.12)" strokeWidth="11" />
        {segments.map((segment) => {
          const length = (segment.value / 100) * circumference
          const dash = `${length} ${circumference - length}`
          const currentOffset = -offset
          offset += length
          return (
            <circle
              key={segment.color}
              cx="42"
              cy="42"
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth="11"
              strokeDasharray={dash}
              strokeDashoffset={currentOffset}
              transform="rotate(-90 42 42)"
            />
          )
        })}
      </svg>
      <span className="font-mono text-[0.62rem] tracking-[0.18em] text-cream/60 uppercase">{label}</span>
    </div>
  )
}

function AccuKnoxPreview() {
  return (
    <BrowserFrame title="accuknox — cnapp dashboard">
      <div className="flex flex-wrap gap-2">
        {['CSPM', 'CWPP', 'Registry Scan', 'Ticket'].map((tab, i) => (
          <span
            key={tab}
            className={`rounded-full px-3 py-1.5 text-[0.68rem] font-semibold ${
              i === 0 ? 'bg-accent text-white' : 'bg-cream/8 text-cream/65'
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-start justify-around gap-4">
        <Donut
          label="Cloud accounts"
          segments={[
            { value: 55, color: '#c75b27' },
            { value: 28, color: '#d9a441' },
            { value: 17, color: '#5c7a5f' },
          ]}
        />
        <Donut
          label="Workload alerts"
          segments={[
            { value: 38, color: '#c75b27' },
            { value: 34, color: '#d9a441' },
            { value: 28, color: '#5c7a5f' },
          ]}
        />
        <div className="min-w-32 flex-1 space-y-2">
          {['Add custom widget', 'Show / hide instantly', 'Search widgets', 'Reset layout'].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded-lg bg-cream/8 px-3 py-2 text-[0.7rem] text-cream/80"
            >
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] bg-moss text-[0.55rem] text-cream">
                ✓
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  )
}

const previews: Record<ProjectPreviewKind, () => ReactNode> = {
  staynest: StayNestPreview,
  quickcompare: QuickComparePreview,
  accuknox: AccuKnoxPreview,
}

interface ProjectPreviewProps {
  kind: ProjectPreviewKind
  label: string
}

export default function ProjectPreview({ kind, label }: ProjectPreviewProps) {
  const Preview = previews[kind]
  if (!Preview) return null
  return (
    <figure role="img" aria-label={label} className="project-preview-inner">
      <div aria-hidden="true">
        <Preview />
      </div>
    </figure>
  )
}
