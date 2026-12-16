// Product categories data — used for static rendering before DB is connected
export interface CategoryData {
  code: string
  name: string
  slug: string
  description: string
  image: string
  products: ProductData[]
}

export interface ProductData {
  code: string
  name: string
  slug: string
  description: string
  image: string
  category: string
  featured: boolean
  has3D: boolean
  designs?: { code: string; name: string }[]
  dimensions?: { label: string; value: string; unit: string }[]
}

export const categories: CategoryData[] = [
  {
    code: 'CW',
    name: 'Compound Wall',
    slug: 'compound-wall',
    description: 'Premium precast compound walls with various panel designs, customizable length and height. Available in Plain, Rock, Diamond, and more patterns.',
    image: '/images/reference/CW.jpg',
    products: [
      {
        code: 'CW-STANDARD',
        name: 'Standard Compound Wall',
        slug: 'standard-compound-wall',
        description: 'Fully customizable compound wall system. Choose your length, height, panel design, top decorative panel, and post caps.',
        image: '/images/reference/CW.jpg',
        category: 'CW',
        featured: true,
        has3D: true,
        designs: [
          { code: 'CW-P-01', name: 'Plain' },
          { code: 'CW-P-02', name: 'Rock' },
          { code: 'CW-P-03', name: 'Diamond' },
          { code: 'CW-P-04', name: 'Diamond with Bindi' },
          { code: 'CW-P-05', name: 'Square' },
        ],
        dimensions: [
          { label: 'Panel Width', value: '5', unit: 'ft' },
          { label: 'Panel Height', value: '1', unit: 'ft' },
          { label: 'Post Heights', value: '6-10', unit: 'ft' },
          { label: 'Wall Length', value: 'Custom', unit: '' },
        ],
      },
    ],
  },
  {
    code: 'DS',
    name: 'Drainage Cover',
    slug: 'drainage-cover',
    description: 'Durable precast concrete drainage covers for commercial and residential use. Multiple sizes available.',
    image: '/images/reference/DS.jpg',
    products: [
      {
        code: 'DS-001',
        name: 'Standard Drainage Cover',
        slug: 'standard-drainage-cover',
        description: 'Heavy-duty precast concrete drainage cover slab. Built to withstand heavy loads.',
        image: '/images/reference/DS.jpg',
        category: 'DS',
        featured: true,
        has3D: true,
        designs: [
          { code: 'DS-D-01', name: 'Design 01' },
          { code: 'DS-D-02', name: 'Design 02' },
        ],
        dimensions: [
          { label: 'Available Sizes', value: 'Multiple', unit: '' },
          { label: 'Thickness', value: 'Contact for specification', unit: '' },
        ],
      },
    ],
  },
  {
    code: 'FP',
    name: 'Fencing Pole',
    slug: 'fencing-pole',
    description: 'Strong and reliable RCC fencing poles including Y, Normal, and L-bent poles in multiple heights.',
    image: '/images/reference/FP.jpg',
    products: [
      {
        code: 'FP-Y-01',
        name: 'Y Pole',
        slug: 'y-pole',
        description: 'Y-shaped RCC fencing pole for barbed wire fencing installations.',
        image: '/images/reference/FP.jpg',
        category: 'FP',
        featured: true,
        has3D: true,
        dimensions: [
          { label: 'Heights', value: '6, 7, 8, 9, 10', unit: 'ft' },
        ],
      },
      {
        code: 'FP-N-01',
        name: 'Normal Pole',
        slug: 'normal-pole',
        description: 'Standard RCC fencing pole for boundary walls and fencing.',
        image: '/images/reference/FP.jpg',
        category: 'FP',
        featured: false,
        has3D: true,
        dimensions: [
          { label: 'Heights', value: '6, 7, 8, 9, 10', unit: 'ft' },
        ],
      },
      {
        code: 'FP-L-01',
        name: 'L Pole',
        slug: 'l-pole',
        description: 'L-bent RCC fencing pole for corner and angled fencing installations.',
        image: '/images/reference/FP.jpg',
        category: 'FP',
        featured: false,
        has3D: true,
        dimensions: [
          { label: 'Heights', value: '6, 7, 8, 9, 10', unit: 'ft' },
        ],
      },
    ],
  },
  {
    code: 'DF',
    name: 'Door Frame',
    slug: 'door-frame',
    description: 'Precast concrete door frames that outlast traditional wooden frames. Multiple designs and sizes.',
    image: '/images/reference/DF.jpg',
    products: [
      {
        code: 'DF-STD-01',
        name: 'Standard Door Frame',
        slug: 'standard-door-frame',
        description: 'Durable precast RCC door frame. Termite-proof, weather-resistant, and long-lasting.',
        image: '/images/reference/DF.jpg',
        category: 'DF',
        featured: true,
        has3D: true,
        dimensions: [
          { label: 'Sizes', value: 'Contact for specification', unit: '' },
        ],
      },
    ],
  },
  {
    code: 'RM',
    name: 'Precast Rooms',
    slug: 'precast-rooms',
    description: 'Complete precast rooms built quickly and efficiently using compound wall technology. Ideal for guard rooms, storage, and site offices.',
    image: '/images/reference/CW.jpg',
    products: [
      {
        code: 'RM-STD-01',
        name: 'Precast Room',
        slug: 'precast-room',
        description: 'Fully assembled room using precast compound wall panels. Quick installation, durable, and cost-effective.',
        image: '/images/reference/CW.jpg',
        category: 'RM',
        featured: false,
        has3D: false,
        dimensions: [
          { label: 'Size', value: 'Contact Our Team', unit: '' },
        ],
      },
    ],
  },
]

export function getCategoryBySlug(slug: string): CategoryData | undefined {
  return categories.find(c => c.slug === slug)
}

export function getProductBySlug(categorySlug: string, productSlug: string): ProductData | undefined {
  const cat = getCategoryBySlug(categorySlug)
  return cat?.products.find(p => p.slug === productSlug)
}

export function getAllProducts(): ProductData[] {
  return categories.flatMap(c => c.products)
}

export function getFeaturedProducts(): ProductData[] {
  return getAllProducts().filter(p => p.featured)
}
