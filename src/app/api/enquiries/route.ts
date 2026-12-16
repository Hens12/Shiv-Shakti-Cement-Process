import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, email, location, notes, configuration } = body

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      )
    }

    // Generate enquiry ID
    const year = new Date().getFullYear()
    const id = `ENQ-${year}-${Date.now().toString(36).toUpperCase()}`

    // In production, save to database via Prisma
    const enquiry = {
      id,
      name,
      phone,
      email: email || null,
      location: location || null,
      notes: notes || null,
      configuration: configuration || null,
      status: 'NEW',
      createdAt: new Date().toISOString(),
    }

    console.log('New enquiry received:', enquiry)

    return NextResponse.json({ success: true, enquiryId: id })
  } catch (error) {
    console.error('Enquiry error:', error)
    return NextResponse.json(
      { error: 'Failed to submit enquiry' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // In production, fetch from DB with auth check
  return NextResponse.json({ enquiries: [] })
}
