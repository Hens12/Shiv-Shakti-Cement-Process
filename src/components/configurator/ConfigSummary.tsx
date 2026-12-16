'use client'

import { useConfiguratorStore, PANEL_DESIGNS, TOP_DESIGNS, CAP_DESIGNS } from '@/lib/configuration/store'
import { useMemo } from 'react'
import { calculateCompoundWall, getComponentSummary } from '@/lib/calculations/compound-wall'

export default function ConfigSummary() {
  const store = useConfiguratorStore()

  const wallConfig = useMemo(() => store.getWallConfig(), [
    store.wallLength, store.wallHeight, store.panelWidth, store.panelHeight,
    store.panelThickness, store.postWidth, store.postDepth, store.postHeight,
    store.topDesignId, store.capId,
  ])

  const calc = useMemo(() => calculateCompoundWall(wallConfig), [wallConfig])
  const summary = useMemo(() => getComponentSummary(calc, wallConfig), [calc, wallConfig])

  const panelDesign = PANEL_DESIGNS.find(d => d.id === store.panelDesignId)
  const topDesign = store.topDesignId ? TOP_DESIGNS.find(d => d.id === store.topDesignId) : null
  const capDesign = store.capId ? CAP_DESIGNS.find(d => d.id === store.capId) : null

  return (
    <div className="p-4 lg:p-5 space-y-4">
      <div>
        <h2 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-1">Configuration Summary</h2>
        <div className="w-8 h-0.5 bg-accent-blue rounded-full" />
      </div>

      <div className="space-y-3">
        <SummaryRow label="Wall Length" value={`${store.wallLength} ${store.unit}`} />
        <SummaryRow label="Actual Length" value={`${calc.actualWallLength.toFixed(1)} ${store.unit}`} />
        <SummaryRow label="Wall Height" value={`${store.wallHeight} ${store.unit}`} />
        <SummaryRow label="Panel Design" value={panelDesign?.name || '—'} highlight />
        <SummaryRow label="Panel Size" value={`${store.panelWidth} × ${store.panelHeight} ${store.unit}`} />
        <SummaryRow label="Post Height" value={`${store.postHeight} ${store.unit}`} />
        <SummaryRow label="Top Design" value={topDesign?.name || 'None'} />
        <SummaryRow label="Post Cap" value={capDesign?.name || 'None'} />
      </div>

      {/* Component counts */}
      <div className="pt-4 border-t border-concrete-200">
        <h3 className="text-xs font-semibold text-concrete-500 uppercase tracking-wider mb-3">
          Estimated Components
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <ComponentCard label="Posts" count={summary.posts.count} />
          <ComponentCard label="Wall Panels" count={summary.panels.count} />
          <ComponentCard label="Panels/Span" count={calc.panelsPerSpan} />
          <ComponentCard label="Spans" count={calc.numberOfSpans} />
          {summary.topSections.count > 0 && (
            <ComponentCard label="Top Sections" count={summary.topSections.count} />
          )}
          {summary.caps.count > 0 && (
            <ComponentCard label="Caps" count={summary.caps.count} />
          )}
        </div>
      </div>
    </div>
  )
}

function SummaryRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-concrete-500">{label}</span>
      <span className={`text-xs font-semibold ${highlight ? 'text-accent-blue' : 'text-charcoal'}`}>
        {value}
      </span>
    </div>
  )
}

function ComponentCard({ label, count }: { label: string; count: number }) {
  return (
    <div className="bg-concrete-50 border border-concrete-200 rounded-lg px-3 py-2 text-center">
      <div className="text-lg font-bold text-charcoal">{count}</div>
      <div className="text-[10px] text-concrete-500 uppercase tracking-wider">{label}</div>
    </div>
  )
}
