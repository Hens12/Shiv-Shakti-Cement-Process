import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FolderPhotoGallery from '@/components/gallery/FolderPhotoGallery'
import {
  getCategoryImages,
  getGalleryCategorySummaries,
  getTotalGalleryImages,
} from '@/lib/data/gallery'

export default function GalleryPage() {
  const initial = getCategoryImages('ALL', { page: 1, limit: 48 })
  const categorySummaries = getGalleryCategorySummaries()
  const totalAll = getTotalGalleryImages()

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-20 lg:pt-24">
        <div className="bg-charcoal text-white py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">Gallery</h1>
            <p className="mt-2 text-concrete-400">
              All folder-wise precast concrete product and project photos ({totalAll.toLocaleString()} photos).
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <FolderPhotoGallery
            initialItems={initial.items}
            initialTotal={initial.total}
            initialHasMore={initial.hasMore}
            categories={categorySummaries}
            totalAll={totalAll}
          />
        </div>
      </div>

      <Footer />
    </main>
  )
}
