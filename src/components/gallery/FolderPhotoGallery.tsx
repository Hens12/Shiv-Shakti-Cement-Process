'use client'

import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight, Search, FolderOpen, Loader2, ImageIcon } from 'lucide-react'
import type { GalleryImageItem, GalleryCategorySummary } from '@/lib/data/gallery'

interface FolderPhotoGalleryProps {
  initialItems: GalleryImageItem[]
  initialTotal: number
  initialHasMore: boolean
  categories?: GalleryCategorySummary[]
  totalAll?: number
  fixedCategory?: string
  initialCategory?: string
  title?: string
  subtitle?: string
}

export default function FolderPhotoGallery({
  initialItems,
  initialTotal,
  initialHasMore,
  categories = [],
  totalAll = initialTotal,
  fixedCategory,
  initialCategory = fixedCategory || 'ALL',
  title,
  subtitle,
}: FolderPhotoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(fixedCategory || 'ALL')
  const [items, setItems] = useState<GalleryImageItem[]>(initialItems)
  const [total, setTotal] = useState<number>(initialTotal)
  const [page, setPage] = useState<number>(1)
  const [hasMore, setHasMore] = useState<boolean>(initialHasMore)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [debouncedQuery, setDebouncedQuery] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [loadingMore, setLoadingMore] = useState<boolean>(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 250)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const fetchGallery = useCallback(
    async (categoryCode: string, targetPage: number, query: string, append: boolean, limit = 48) => {
      if (append) {
        setLoadingMore(true)
      } else {
        setLoading(true)
      }
      try {
        const params = new URLSearchParams({
          category: categoryCode,
          page: String(targetPage),
          limit: String(limit),
        })
        if (query.trim()) {
          params.set('q', query.trim())
        }
        const res = await fetch(`/api/gallery?${params.toString()}`)
        if (!res.ok) throw new Error('Failed to load gallery')
        const data = await res.json()
        setItems(prev => (append ? [...prev, ...data.items] : data.items))
        setTotal(data.total)
        setPage(data.page)
        setHasMore(data.hasMore)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
        setLoadingMore(false)
      }
    },
    []
  )

  // Refetch when category or search changes (skip very first mount only if initialItems match)
  const [initialized, setInitialized] = useState(false)
  useEffect(() => {
    if (!initialized) {
      setInitialized(true)
      if (selectedCategory !== initialCategory) {
        fetchGallery(selectedCategory, 1, debouncedQuery, false)
      }
      return
    }
    fetchGallery(selectedCategory, 1, debouncedQuery, false)
  }, [selectedCategory, initialCategory, debouncedQuery, fetchGallery, initialized])

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex(prev => (prev !== null && prev < items.length - 1 ? prev + 1 : prev))
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex(prev => (prev !== null && prev > 0 ? prev - 1 : prev))
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, items.length])

  const handleCategoryChange = (code: string) => {
    if (code === selectedCategory) return
    setLightboxIndex(null)
    setSelectedCategory(code)
  }

  const activeLightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null

  return (
    <div>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h2 className="text-2xl font-bold text-charcoal">{title}</h2>}
          {subtitle && <p className="text-sm text-concrete-500 mt-1">{subtitle}</p>}
        </div>
      )}

      {/* Controls bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        {!fixedCategory && categories.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryChange('ALL')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors
                ${selectedCategory === 'ALL'
                  ? 'bg-charcoal text-white'
                  : 'bg-concrete-100 text-concrete-600 hover:bg-concrete-200'
                }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              All Folders
              <span className="text-xs opacity-75">({totalAll + 4})</span>
            </button>
            {categories.map(cat => (
              <button
                key={cat.code}
                onClick={() => handleCategoryChange(cat.code)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors
                  ${selectedCategory === cat.code
                    ? 'bg-charcoal text-white'
                    : 'bg-concrete-100 text-concrete-600 hover:bg-concrete-200'
                  }`}
              >
                {cat.label}
                <span className="text-xs opacity-75">({cat.count})</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm text-concrete-600">
            <ImageIcon className="w-4 h-4 text-accent-blue" />
            <span>
              Showing <strong className="text-charcoal">{items.length}</strong> of{' '}
              <strong className="text-charcoal">{total}</strong> folder photos
            </span>
          </div>
        )}

        {/* Search */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-concrete-400" />
          <input
            type="text"
            placeholder="Search photo name..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue bg-white"
          />
        </div>
      </div>

      {/* Count summary */}
      {!fixedCategory && (
        <div className="mb-4 text-xs text-concrete-500">
          Showing <strong className="text-charcoal">{items.length}</strong> of{' '}
          <strong className="text-charcoal">{total}</strong> photos
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-concrete-100 animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-concrete-50 rounded-xl border border-concrete-200">
          <p className="text-concrete-500 font-medium">No photos found.</p>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="mt-2 text-sm text-accent-blue hover:underline"
            >
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {items.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              onClick={() => setLightboxIndex(idx)}
              className="relative aspect-square rounded-xl overflow-hidden bg-concrete-100 border border-concrete-200 group cursor-pointer text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="inline-block px-1.5 py-0.5 bg-black/70 text-white text-[10px] rounded truncate max-w-full">
                  {img.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Pagination / Load more */}
      {hasMore && !loading && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => fetchGallery(selectedCategory, page + 1, debouncedQuery, true, 48)}
            disabled={loadingMore}
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-charcoal hover:bg-charcoal-light rounded-xl transition-colors disabled:opacity-60"
          >
            {loadingMore && <Loader2 className="w-4 h-4 animate-spin" />}
            Load More Photos ({Math.min(48, total - items.length)} more)
          </button>
          {total - items.length > 48 && (
            <button
              onClick={() => fetchGallery(selectedCategory, page + 1, debouncedQuery, true, 120)}
              disabled={loadingMore}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-charcoal bg-concrete-100 hover:bg-concrete-200 rounded-xl transition-colors disabled:opacity-60"
            >
              Load +120
            </button>
          )}
        </div>
      )}

      {/* Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 z-10 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {lightboxIndex > 0 && (
            <button
              className="absolute left-3 sm:left-6 z-10 p-2.5 text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              onClick={e => {
                e.stopPropagation()
                setLightboxIndex(lightboxIndex - 1)
              }}
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {lightboxIndex < items.length - 1 && (
            <button
              className="absolute right-3 sm:right-6 z-10 p-2.5 text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              onClick={e => {
                e.stopPropagation()
                setLightboxIndex(lightboxIndex + 1)
              }}
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <div
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.name}
              className="max-h-[78vh] max-w-full object-contain rounded-lg"
            />
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-concrete-300">
              <span className="px-2 py-0.5 bg-white/10 rounded text-white font-medium">
                {activeLightboxItem.category}
              </span>
              <span className="truncate max-w-xs sm:max-w-md">{activeLightboxItem.name}</span>
              <span className="text-concrete-400">
                {lightboxIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
