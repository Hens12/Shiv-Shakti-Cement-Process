import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProductsExplorer from '@/components/products/ProductsExplorer'
import { categories } from '@/lib/data/products'
import {
  getCategoryImages,
  getGalleryCategorySummaries,
  getSampleImagesForCategory,
  getTotalGalleryImages,
  type GalleryImageItem,
} from '@/lib/data/gallery'

export default function ProductsPage() {
  const categorySamples: Record<string, GalleryImageItem[]> = {}
  const categoryCounts: Record<string, number> = {}

  const summaries = getGalleryCategorySummaries()
  for (const cat of categories) {
    categorySamples[cat.code] = getSampleImagesForCategory(cat.code, 4)
    categoryCounts[cat.code] = summaries.find(s => s.code === cat.code)?.count ?? 0
  }

  const initialGallery = getCategoryImages('ALL', { page: 1, limit: 48 })
  const totalAllImages = getTotalGalleryImages()

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-20 lg:pt-24">
        {/* Header */}
        <div className="bg-charcoal text-white py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">Our Products</h1>
            <p className="mt-2 text-concrete-400 max-w-xl">
              Browse our complete range of precast concrete products and folder-wise project photos ({totalAllImages.toLocaleString()} photos).
            </p>
          </div>
        </div>

        <ProductsExplorer
          categorySamples={categorySamples}
          categoryCounts={categoryCounts}
          initialGalleryItems={initialGallery.items}
          initialGalleryTotal={initialGallery.total}
          initialGalleryHasMore={initialGallery.hasMore}
          galleryCategories={summaries}
          totalAllImages={totalAllImages}
        />
      </div>

      <Footer />
    </main>
  )
}
