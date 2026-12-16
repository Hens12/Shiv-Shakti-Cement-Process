import manifestData from './gallery-manifest.json'

export interface GalleryImageItem {
  src: string
  name: string
  category: string
  code: string
  slug: string
}

export interface GalleryCategorySummary {
  code: string
  slug: string
  label: string
  count: number
}

interface ManifestShape {
  categories: Record<
    string,
    {
      code: string
      slug: string
      label: string
      count: number
      images: GalleryImageItem[]
    }
  >
  totalImages: number
}

const manifest = manifestData as ManifestShape

export const GALLERY_REFERENCE_IMAGES: GalleryImageItem[] = [
  { src: '/images/reference/CW.jpg', name: 'CW.jpg (Reference)', category: 'Compound Walls', code: 'CW', slug: 'compound-wall' },
  { src: '/images/reference/DS.jpg', name: 'DS.jpg (Reference)', category: 'Drainage Covers', code: 'DS', slug: 'drainage-cover' },
  { src: '/images/reference/FP.jpg', name: 'FP.jpg (Reference)', category: 'Fencing Poles', code: 'FP', slug: 'fencing-pole' },
  { src: '/images/reference/DF.jpg', name: 'DF.jpg (Reference)', category: 'Door Frames', code: 'DF', slug: 'door-frame' },
]

export function getGalleryCategorySummaries(): GalleryCategorySummary[] {
  return Object.values(manifest.categories).map(c => ({
    code: c.code,
    slug: c.slug,
    label: c.label,
    count: c.count,
  }))
}

export function getTotalGalleryImages(): number {
  return manifest.totalImages
}

export function getCategoryImages(
  categoryCode: string | null,
  options?: { page?: number; limit?: number; query?: string; includeReference?: boolean }
) {
  const page = Math.max(1, options?.page ?? 1)
  const limit = Math.max(1, Math.min(500, options?.limit ?? 48))
  const query = options?.query?.trim().toLowerCase() ?? ''
  const includeReference = options?.includeReference ?? true

  let list: GalleryImageItem[] = []

  if (!categoryCode || categoryCode === 'ALL') {
    if (includeReference) {
      list.push(...GALLERY_REFERENCE_IMAGES)
    }
    for (const cat of Object.values(manifest.categories)) {
      list.push(...cat.images)
    }
  } else {
    const cat = manifest.categories[categoryCode]
    if (includeReference) {
      list.push(...GALLERY_REFERENCE_IMAGES.filter(r => r.code === categoryCode))
    }
    if (cat) {
      list.push(...cat.images)
    }
  }

  if (query) {
    list = list.filter(
      img =>
        img.name.toLowerCase().includes(query) ||
        img.category.toLowerCase().includes(query)
    )
  }

  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * limit
  const items = list.slice(start, start + limit)

  return {
    items,
    total,
    page: safePage,
    limit,
    totalPages,
    hasMore: safePage < totalPages,
  }
}

export function getSampleImagesForCategory(categoryCode: string, count = 4): GalleryImageItem[] {
  const cat = manifest.categories[categoryCode]
  if (!cat) return []
  return cat.images.slice(0, count)
}
