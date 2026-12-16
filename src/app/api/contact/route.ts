import { NextResponse } from 'next/server'
import { CONTACT_INFO } from '@/lib/data/contact'

export async function GET() {
  return NextResponse.json({
    companyName: CONTACT_INFO.companyName,
    mainContact: CONTACT_INFO.mainContact.phone,
    managerContacts: CONTACT_INFO.managerContacts.map(m => m.phone),
    whatsapp: CONTACT_INFO.mainContact.whatsapp,
    headOffice: {
      label: CONTACT_INFO.headOffice.label,
      address: CONTACT_INFO.headOffice.address,
      directionsUrl: CONTACT_INFO.headOffice.directionsUrl,
    },
    branchOffices: CONTACT_INFO.branchOffices.map(b => ({
      label: b.label,
      address: b.address,
      directionsUrl: b.directionsUrl || null,
    })),
    workingHours: CONTACT_INFO.workingHours,
  })
}
