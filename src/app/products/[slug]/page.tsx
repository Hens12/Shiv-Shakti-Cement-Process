import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FolderPhotoGallery from '@/components/gallery/FolderPhotoGallery'
import { categories, getCategoryBySlug } from '@/lib/data/products'
import { getCategoryImages, getSampleImagesForCategory } from '@/lib/data/gallery'
import { ArrowLeft, ArrowRight, Box, Images, Layers, Ruler } from 'lucide-react'

export function generateStaticParams() {
  return categories.map(cat => ({ slug: cat.slug }))
}

export default function CategoryProductsPage({
  params,
}: {
  params: { slug: string }
}) {
  const category = getCategoryBySlug(params.slug)
  if (!category) {
    notFound()
  }

  const initialGallery = getCategoryImages(category.code, { page: 1, limit: 48 })
  const samples = getSampleImagesForCategory(category.code, 4)

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-20 lg:pt-24">
        {/* Header */}
        <div className="bg-charcoal text-white py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-concrete-400 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Products
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/10 text-concrete-200 text-xs font-medium rounded-md mb-3">
                  <span>Category Code: {category.code}</span>
                  <span>•</span>
                  <span>{initialGallery.total.toLocaleString()} Photos</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">{category.name}</h1>
                <p className="mt-2 text-concrete-400 max-w-2xl">{category.description}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.code === 'CW' && (
                  <Link
                    href="/designer/compound-wall"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-xl transition-colors"
                  >
                    <Box className="w-4 h-4" />
                    Design in 3D
                  </Link>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-charcoal bg-white hover:bg-concrete-100 rounded-xl transition-colors"
                >
                  Request Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Category Products List */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-concrete-200">
          <div className="flex items-center gap-2 mb-6">
            <Layers className="w-4 h-4 text-accent-blue" />
            <h2 className="text-xl font-bold text-charcoal">
              Products in {category.name} ({category.products.length})
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map(product => (
              <div
                key={product.code}
                className="bg-white border border-concrete-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative h-52 bg-concrete-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.has3D && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 bg-charcoal/80 text-white text-[10px] font-medium rounded-md">
                      <Box className="w-3 h-3" /> 3D Available
                    </span>
                  )}
                </div>

                {/* Folder sample strip */}
                {samples.length > 0 && (
                  <div className="grid grid-cols-4 gap-1 p-1.5 bg-concrete-50 border-b border-concrete-200">
                    {samples.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded overflow-hidden bg-concrete-200">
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
                  <div className="text-[11px] font-mono text-concrete-400 uppercase">{product.code}</div>
                  <h3 className="text-lg font-bold text-charcoal mt-0.5">{product.name}</h3>
                  <p className="mt-1.5 text-sm text-concrete-500 flex-1">{product.description}</p>

                  {product.dimensions && product.dimensions.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-concrete-100 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                        <Ruler className="w-3.5 h-3.5 text-accent-blue" /> Specifications
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.dimensions.map(d => (
                          <span
                            key={d.label}
                            className="px-2 py-0.5 text-[11px] bg-concrete-100 text-concrete-700 rounded"
                          >
                            {d.label}: {d.value} {d.unit}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {product.designs && product.designs.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {product.designs.map(design => (
                        <span
                          key={design.code}
                          className="px-2 py-0.5 text-[10px] border border-concrete-200 text-concrete-600 rounded-full"
                        >
                          {design.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-concrete-100 flex gap-2">
                    <a
                      href="#folder-photos"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-charcoal bg-concrete-100 hover:bg-concrete-200 rounded-lg transition-colors"
                    >
                      <Images className="w-3.5 h-3.5" />
                      All Photos ({initialGallery.total})
                    </a>
                    {product.category === 'CW' ? (
                      <Link
                        href="/designer/compound-wall"
                        className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
                      >
                        Configure 3D
                      </Link>
                    ) : (
                      <Link
                        href="/contact"
                        className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-white bg-charcoal hover:bg-charcoal-light rounded-lg transition-colors"
                      >
                        Enquire
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full Folder Photo Gallery for this Category */}
        <div id="folder-photos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <FolderPhotoGallery
            initialItems={initialGallery.items}
            initialTotal={initialGallery.total}
            initialHasMore={initialGallery.hasMore}
            fixedCategory={category.code}
            title={`${category.name} — Folder Photos`}
            subtitle={`All photos from the ${category.name} (${category.code}) folder. Click any photo to view full screen.`}
          />
        </div>
      </div>

      <Footer />
    </main>
  )
}
