'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { categories, getAllProducts, type ProductData } from '@/lib/data/products'
import type { GalleryImageItem, GalleryCategorySummary } from '@/lib/data/gallery'
import FolderPhotoGallery from '@/components/gallery/FolderPhotoGallery'
import { Box, Search, ArrowRight, SlidersHorizontal, Images } from 'lucide-react'

interface ProductsExplorerProps {
  categorySamples: Record<string, GalleryImageItem[]>
  categoryCounts: Record<string, number>
  initialGalleryItems: GalleryImageItem[]
  initialGalleryTotal: number
  initialGalleryHasMore: boolean
  galleryCategories: GalleryCategorySummary[]
  totalAllImages: number
}

export default function ProductsExplorer({
  categorySamples,
  categoryCounts,
  initialGalleryItems,
  initialGalleryTotal,
  initialGalleryHasMore,
  galleryCategories,
  totalAllImages,
}: ProductsExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  const products = useMemo(() => {
    const filtered = getAllProducts().filter(p => {
      if (selectedCategory && p.category !== selectedCategory) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q)
        )
      }
      return true
    })

    if (sortBy === 'featured') {
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    return filtered
  }, [selectedCategory, searchQuery, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* LEFT — Filters */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="w-4 h-4 text-concrete-500" />
              <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider">Categories</h2>
            </div>

            <button
              onClick={() => setSelectedCategory(null)}
              className={`w-full text-left px-3 py-2 text-sm rounded-lg mb-1 transition-colors flex items-center justify-between
                ${!selectedCategory ? 'bg-accent-blue/10 text-accent-blue font-medium' : 'text-concrete-600 hover:bg-concrete-50'}`}
            >
              <span>All Products</span>
              <span className="text-xs text-concrete-400">{totalAllImages}</span>
            </button>

            {categories.map(cat => (
              <button
                key={cat.code}
                onClick={() => setSelectedCategory(cat.code)}
                className={`w-full text-left px-3 py-2 text-sm rounded-lg mb-1 transition-colors flex items-center justify-between
                  ${selectedCategory === cat.code ? 'bg-accent-blue/10 text-accent-blue font-medium' : 'text-concrete-600 hover:bg-concrete-50'}`}
              >
                <span>
                  {cat.name}
                  <span className="text-concrete-400 text-xs ml-1">({cat.code})</span>
                </span>
                <span className="text-xs text-concrete-400">{categoryCounts[cat.code] ?? 0}</span>
              </button>
            ))}

            {/* Search */}
            <div className="mt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-concrete-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                />
              </div>
            </div>

            {/* Sort */}
            <div className="mt-4">
              <label className="block text-xs font-medium text-concrete-500 mb-1">Sort by</label>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
              >
                <option value="featured">Featured</option>
                <option value="name">Name</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </aside>

        {/* CENTER — Product Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-concrete-500">
              {products.length} product{products.length !== 1 ? 's' : ''}
            </p>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-concrete-400">No products found.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard
                  key={product.code}
                  product={product}
                  samples={categorySamples[product.category] || []}
                  photoCount={categoryCounts[product.category] || 0}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Folder-Wise Photos Showcase */}
      <div className="mt-16 pt-12 border-t border-concrete-200">
        <FolderPhotoGallery
          key={selectedCategory || 'ALL'}
          initialItems={initialGalleryItems}
          initialTotal={initialGalleryTotal}
          initialHasMore={initialGalleryHasMore}
          categories={galleryCategories}
          totalAll={totalAllImages}
          fixedCategory={selectedCategory || undefined}
          initialCategory="ALL"
          title={
            selectedCategory
              ? `${categories.find(c => c.code === selectedCategory)?.name || selectedCategory} — Folder Photos`
              : 'All Product Folder Photos'
          }
          subtitle="Browse folder-wise photos across all precast categories. Click any photo to inspect full screen."
        />
      </div>
    </div>
  )
}

function ProductCard({
  product,
  samples,
  photoCount,
}: {
  product: ProductData
  samples: GalleryImageItem[]
  photoCount: number
}) {
  const categorySlug = categories.find(c => c.code === product.category)?.slug || ''

  return (
    <div className="group bg-white border border-concrete-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 flex flex-col">
      <div className="relative h-48 overflow-hidden bg-concrete-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.has3D && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-charcoal/80 text-white text-[10px] font-medium rounded-md backdrop-blur-sm">
              <Box className="w-3 h-3" /> 3D
            </span>
          </div>
        )}
        {product.featured && (
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-accent-blue text-white text-[10px] font-medium rounded-md">
              Featured
            </span>
          </div>
        )}
        {photoCount > 0 && (
          <div className="absolute bottom-2.5 right-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black/70 text-white text-[10px] font-medium rounded-md backdrop-blur-sm">
              <Images className="w-3 h-3" /> {photoCount.toLocaleString()} Photos
            </span>
          </div>
        )}
      </div>

      {/* Folder preview strip */}
      {samples.length > 0 && (
        <div className="grid grid-cols-4 gap-1 p-1.5 bg-concrete-50 border-b border-concrete-200">
          {samples.slice(0, 4).map((img, idx) => (
            <div key={idx} className="relative aspect-square rounded overflow-hidden bg-concrete-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col">
        <div className="text-[10px] text-concrete-400 font-medium uppercase tracking-wider mb-1">
          {product.code}
        </div>
        <h3 className="text-base font-bold text-charcoal group-hover:text-accent-blue transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-concrete-500 line-clamp-2 flex-1">{product.description}</p>

        {product.dimensions && product.dimensions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.dimensions.slice(0, 2).map(d => (
              <span key={d.label} className="px-2 py-0.5 text-[10px] bg-concrete-100 text-concrete-600 rounded">
                {d.label}: {d.value} {d.unit}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex gap-2">
          <Link
            href={`/products/${categorySlug}`}
            className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-accent-blue border border-accent-blue/30 hover:bg-accent-blue/10 rounded-lg transition-colors"
          >
            View Photos & Details <ArrowRight className="w-3 h-3" />
          </Link>
          {product.category === 'CW' && (
            <Link
              href="/designer/compound-wall"
              className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
            >
              Configure
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
