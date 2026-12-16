import { NextRequest, NextResponse } from 'next/server'
import {
  getCategoryImages,
  getGalleryCategorySummaries,
  getTotalGalleryImages,
} from '@/lib/data/gallery'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || 'ALL'
  const page = Number(searchParams.get('page') || '1')
  const limit = Number(searchParams.get('limit') || '48')
  const query = searchParams.get('q') || ''

  const result = getCategoryImages(category, {
    page: Number.isFinite(page) ? page : 1,
    limit: Number.isFinite(limit) ? limit : 48,
    query,
  })

  return NextResponse.json({
    ...result,
    categories: getGalleryCategorySummaries(),
    totalAll: getTotalGalleryImages(),
  })
}
