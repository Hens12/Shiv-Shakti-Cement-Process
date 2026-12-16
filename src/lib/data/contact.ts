export interface OfficeLocation {
  id: 'head-office' | 'branch-1' | 'branch-2'
  label: string
  badge: string
  address: string
  directionsUrl?: string
  embedQuery?: string
}

export interface ContactPersonNumber {
  id: string
  label: string
  phone: string
  display: string
  whatsapp: string
}

export const CONTACT_INFO = {
  companyName: 'Shiv Shakti Precast',
  mainContact: {
    id: 'main',
    label: 'Main Contact Number',
    phone: '8139968888',
    display: '+91 81399 68888',
    whatsapp: '918139968888',
  } as ContactPersonNumber,
  managerContacts: [
    {
      id: 'manager-1',
      label: 'Manager Contact 1',
      phone: '9632998188',
      display: '+91 96329 98188',
      whatsapp: '919632998188',
    },
    {
      id: 'manager-2',
      label: 'Manager Contact 2',
      phone: '9611661239',
      display: '+91 96116 61239',
      whatsapp: '919611661239',
    },
    {
      id: 'manager-3',
      label: 'Manager Contact 3',
      phone: '9353551414',
      display: '+91 93535 51414',
      whatsapp: '919353551414',
    },
  ] as ContactPersonNumber[],
  headOffice: {
    id: 'head-office',
    label: 'Head Office (Nelamangala)',
    badge: 'Main Branch',
    address:
      'Sy No. 92/3, Kachanahalli (V), Budihal Post, Kasaba (H), Jyoti Gas Circle, Nelamangala, Bengaluru Rural, Karnataka – 562123.',
    directionsUrl:
      'https://www.google.com/maps/dir//Shiv+shakti+cement+process,+post+Kasaba+%7BH%7D+Jyoti+Gas+Circle,+Sy+No.93%2F3+Kachanahalli,+V,+Budihal,+Karnataka+562123/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x3bae298e2f45c43f:0x7aa4ec62900f4df9?sa=X&ved=1t:57443&ictx=111',
    embedQuery:
      'Shiv shakti cement process, Jyoti Gas Circle, Kachanahalli, Budihal, Nelamangala, Karnataka 562123',
  } as OfficeLocation,
  branchOffices: [
    {
      id: 'branch-1',
      label: 'Branch Office 1 (Hesharaghatta)',
      badge: 'Hesharaghatta Branch',
      address:
        'P-291, Near Janana Bharathi School, Hesharaghatta, Madhure Main Road, Bangalore – 560088.',
      directionsUrl:
        'https://www.google.com/maps/dir//Shiv+shakti+cement+process,+P-291,+Madhure+Main+Rd,+near+janana+Bharathi+school,+hesharaghtta,+Hesaraghatta,+Karnataka+560088/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x3bae25dcb7773d09:0x82323f8e65c221f2?sa=X&ved=1t:57443&ictx=111',
      embedQuery:
        'Shiv shakti cement process, P-291, Madhure Main Rd, Hesaraghatta, Karnataka 560088',
    },
    {
      id: 'branch-2',
      label: 'Branch Office 2 (Magadi Main Road)',
      badge: 'Magadi Main Road Branch',
      address:
        'Survey No. 21/3 & 21/4, Doddamaranahalli Village, Chandrappa Circle, Magadi Main Road, Tharakeri Hobli, Bengaluru, Karnataka – 562130.',
    },
  ] as OfficeLocation[],
  workingHours: 'Mon – Sat: 8:00 AM – 6:00 PM',
}

export const ALL_OFFICES: OfficeLocation[] = [
  CONTACT_INFO.headOffice,
  ...CONTACT_INFO.branchOffices,
]

export function getDirectionsUrl(officeOrAddress: OfficeLocation | string): string {
  if (typeof officeOrAddress !== 'string') {
    if (officeOrAddress.directionsUrl) return officeOrAddress.directionsUrl
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeOrAddress.address)}`
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeOrAddress)}`
}

export function getMapEmbedUrl(officeOrAddress: OfficeLocation | string): string {
  const query =
    typeof officeOrAddress === 'string'
      ? officeOrAddress
      : officeOrAddress.embedQuery || officeOrAddress.address
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
}
