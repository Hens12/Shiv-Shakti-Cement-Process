'use client'

import Image from 'next/image'

interface CompoundWallLoaderProps {
  title?: string
  subtitle?: string
  fullscreen?: boolean
}

export default function CompoundWallLoader({
  title = 'Preparing Compound Wall...',
  subtitle = 'Building posts, panels & 3D scene',
  fullscreen = false,
}: CompoundWallLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-concrete-100 text-charcoal select-none ${
        fullscreen ? 'min-h-screen w-full px-6' : 'w-full h-full px-4 py-8'
      }`}
    >
      {/* Brand mark */}
      <div className="flex items-center gap-2.5 mb-6">
        <Image
          src="/images/logo.png"
          alt="Shiv Shakti Precast"
          width={36}
          height={36}
          className="w-9 h-9 object-contain rounded-full"
        />
        <div className="text-left">
          <div className="text-sm font-bold tracking-tight text-charcoal">Shiv Shakti Precast</div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-concrete-500">
            Compound Wall System
          </div>
        </div>
      </div>

      {/* Animated Compound Wall illustration: 4 posts + 3 spans of stacked panels */}
      <div className="relative flex items-end gap-1.5 px-4 pt-3 pb-1 border-b-2 border-concrete-400">
        {[0, 1, 2].map(span => (
          <div key={span} className="flex items-end gap-1.5">
            {/* Vertical Precast Post + Cap */}
            <div className="flex flex-col items-center">
              <div className="w-3.5 h-1.5 bg-concrete-600 rounded-t-sm" />
              <div className="w-2.5 h-20 bg-concrete-500 rounded-t-[2px] shadow-sm" />
            </div>

            {/* 4 Stacked Precast Panels */}
            <div className="flex flex-col-reverse gap-1 w-14 sm:w-16 pb-0.5">
              {[0, 1, 2, 3].map(row => (
                <div
                  key={row}
                  className="h-3.5 w-full rounded-[2px] bg-concrete-300 border border-concrete-400/70 shadow-sm animate-pulse"
                  style={{
                    animationDelay: `${(span * 4 + row) * 90}ms`,
                    animationDuration: '1.2s',
                  }}
                />
              ))}
              {/* Top arch decoration */}
              <div
                className="h-3 w-full rounded-t-full bg-accent-blue/25 border border-accent-blue/40 animate-pulse"
                style={{ animationDelay: `${span * 150}ms`, animationDuration: '1.2s' }}
              />
            </div>
          </div>
        ))}
        {/* Final End Post */}
        <div className="flex flex-col items-center">
          <div className="w-3.5 h-1.5 bg-concrete-600 rounded-t-sm" />
          <div className="w-2.5 h-20 bg-concrete-500 rounded-t-[2px] shadow-sm" />
        </div>
      </div>

      {/* Text & Spinner */}
      <div className="mt-6 flex items-center gap-2.5">
        <div className="w-4 h-4 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-semibold text-charcoal">{title}</span>
      </div>
      <p className="mt-1 text-xs text-concrete-500">{subtitle}</p>
    </div>
  )
}
