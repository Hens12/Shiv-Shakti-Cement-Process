'use client'

import {
  useConfiguratorStore,
  PANEL_DESIGNS,
  TOP_DESIGNS,
  CAP_DESIGNS,
  WALL_LENGTHS,
  WALL_HEIGHTS,
  POST_HEIGHTS,
  MATERIALS,
} from '@/lib/configuration/store'
import { Ruler, Layers, PaintBucket, Crown, Columns, Gem, type LucideIcon } from 'lucide-react'

function SectionHeader({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="w-4 h-4 text-accent-blue" />
      <h3 className="text-sm font-semibold text-charcoal uppercase tracking-wide">{title}</h3>
    </div>
  )
}

function OptionGrid({ options, selected, onSelect, renderLabel }: {
  options: { id: string; label: string }[]
  selected: string | null
  onSelect: (id: string | null) => void
  renderLabel?: (opt: { id: string; label: string }) => React.ReactNode
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map(opt => (
        <button
          key={opt.id}
          onClick={() => onSelect(opt.id === selected ? null : opt.id)}
          className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all
            ${selected === opt.id
              ? 'border-accent-blue bg-accent-blue/10 text-accent-blue ring-1 ring-accent-blue/30'
              : 'border-concrete-200 bg-white text-concrete-700 hover:border-concrete-400'
            }`}
        >
          {renderLabel ? renderLabel(opt) : opt.label}
        </button>
      ))}
    </div>
  )
}

export default function ConfigControls() {
  const store = useConfiguratorStore()

  return (
    <div className="space-y-6 p-4 lg:p-5">
      <div>
        <h2 className="text-lg font-bold text-charcoal mb-1">Configure Your Wall</h2>
        <p className="text-xs text-concrete-500">Adjust options to see real-time 3D updates</p>
      </div>

      {/* Wall Length */}
      <div>
        <SectionHeader icon={Ruler} title="Wall Length" />
        <div className="flex items-center gap-2 mb-2">
          <input
            type="number"
            value={store.wallLength}
            onChange={e => store.setWallLength(Number(e.target.value) || 10)}
            className="w-20 px-2 py-1.5 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
            min={5}
            max={200}
          />
          <span className="text-xs text-concrete-500">{store.unit}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {WALL_LENGTHS.map(len => (
            <button
              key={len}
              onClick={() => store.setWallLength(len)}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors
                ${store.wallLength === len
                  ? 'bg-accent-blue text-white'
                  : 'bg-concrete-100 text-concrete-600 hover:bg-concrete-200'
                }`}
            >
              {len} ft
            </button>
          ))}
        </div>
      </div>

      {/* Wall Height */}
      <div>
        <SectionHeader icon={Layers} title="Wall Height" />
        <div className="flex flex-wrap gap-1.5">
          {WALL_HEIGHTS.map(h => (
            <button
              key={h}
              onClick={() => store.setWallHeight(h)}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors
                ${store.wallHeight === h
                  ? 'bg-accent-blue text-white'
                  : 'bg-concrete-100 text-concrete-600 hover:bg-concrete-200'
                }`}
            >
              {h} ft
            </button>
          ))}
        </div>
      </div>

      {/* Panel Design */}
      <div>
        <SectionHeader icon={PaintBucket} title="Panel Design" />
        <OptionGrid
          options={PANEL_DESIGNS.map(d => ({ id: d.id, label: d.name }))}
          selected={store.panelDesignId}
          onSelect={(id) => id && store.setPanelDesignId(id)}
        />
      </div>

      {/* Top Design */}
      <div>
        <SectionHeader icon={Crown} title="Top Decorative Panel" />
        <button
          onClick={() => store.setTopDesignId(null)}
          className={`w-full mb-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all
            ${store.topDesignId === null
              ? 'border-accent-blue bg-accent-blue/10 text-accent-blue'
              : 'border-concrete-200 bg-white text-concrete-500 hover:border-concrete-400'
            }`}
        >
          None
        </button>
        <OptionGrid
          options={TOP_DESIGNS.map(d => ({ id: d.id, label: d.name }))}
          selected={store.topDesignId}
          onSelect={(id) => store.setTopDesignId(id)}
        />
      </div>

      {/* Post Height */}
      <div>
        <SectionHeader icon={Columns} title="Post Height" />
        <div className="flex flex-wrap gap-1.5">
          {POST_HEIGHTS.map(h => (
            <button
              key={h}
              onClick={() => store.setPostHeight(h)}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors
                ${store.postHeight === h
                  ? 'bg-accent-blue text-white'
                  : 'bg-concrete-100 text-concrete-600 hover:bg-concrete-200'
                }`}
            >
              {h} ft
            </button>
          ))}
        </div>
      </div>

      {/* Post Cap */}
      <div>
        <SectionHeader icon={Gem} title="Post Cap" />
        <button
          onClick={() => store.setCapId(null)}
          className={`w-full mb-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all
            ${store.capId === null
              ? 'border-accent-blue bg-accent-blue/10 text-accent-blue'
              : 'border-concrete-200 bg-white text-concrete-500 hover:border-concrete-400'
            }`}
        >
          None
        </button>
        <OptionGrid
          options={CAP_DESIGNS.map(d => ({ id: d.id, label: d.name }))}
          selected={store.capId}
          onSelect={(id) => store.setCapId(id)}
        />
      </div>

      {/* Material */}
      <div>
        <SectionHeader icon={PaintBucket} title="Material / Finish" />
        <div className="grid grid-cols-2 gap-2">
          {MATERIALS.map(m => (
            <button
              key={m.id}
              onClick={() => store.setMaterial(m.id)}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-all
                ${store.material === m.id
                  ? 'border-accent-blue bg-accent-blue/10 text-accent-blue ring-1 ring-accent-blue/30'
                  : 'border-concrete-200 bg-white text-concrete-700 hover:border-concrete-400'
                }`}
            >
              <div className="w-4 h-4 rounded-full border border-concrete-300" style={{ backgroundColor: m.color }} />
              {m.name}
            </button>
          ))}
        </div>
      </div>

      {/* Show Dimensions */}
      <div className="pt-2 border-t border-concrete-200">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={store.showDimensions}
            onChange={e => store.setShowDimensions(e.target.checked)}
            className="rounded border-concrete-300 text-accent-blue focus:ring-accent-blue"
          />
          <span className="text-xs text-concrete-600">Show Dimensions</span>
        </label>
      </div>
    </div>
  )
}
