import Link from 'next/link'
import Image from 'next/image'
import { Phone, MapPin, MessageCircle, Building2 } from 'lucide-react'
import { CONTACT_INFO, getDirectionsUrl } from '@/lib/data/contact'
import { generateWhatsAppUrl } from '@/lib/whatsapp'

export default function Footer() {
  const whatsappUrl = generateWhatsAppUrl(
    CONTACT_INFO.mainContact.whatsapp,
    'Hello Shiv Shakti Precast, I would like to enquire about your precast concrete products.'
  )

  return (
    <footer className="bg-charcoal text-concrete-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.png"
                alt="Shiv Shakti Precast"
                width={40}
                height={40}
                className="w-10 h-10 object-contain brightness-0 invert opacity-80"
              />
              <div>
                <span className="text-lg font-bold text-white">Shiv Shakti</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-concrete-500">
                  Precast Concrete
                </span>
              </div>
            </div>
            <p className="text-sm text-concrete-400 leading-relaxed">
              Premium precast concrete solutions built for strength and style.
              Manufacturing compound walls, drainage covers, fencing poles, door frames, and complete precast rooms.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Products</h3>
            <ul className="space-y-2">
              {[
                { href: '/products/compound-wall', label: 'Compound Wall' },
                { href: '/products/drainage-cover', label: 'Drainage Cover' },
                { href: '/products/fencing-pole', label: 'Fencing Pole' },
                { href: '/products/door-frame', label: 'Door Frame' },
                { href: '/products/precast-rooms', label: 'Precast Rooms' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-concrete-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Offices</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 mt-0.5 shrink-0 text-accent-blue" />
                <div className="text-xs text-concrete-400 leading-relaxed">
                  <span className="block text-white font-medium mb-0.5">{CONTACT_INFO.headOffice.label}</span>
                  <a
                    href={getDirectionsUrl(CONTACT_INFO.headOffice)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_INFO.headOffice.address}
                  </a>
                </div>
              </li>
              {CONTACT_INFO.branchOffices.map(branch => (
                <li key={branch.id} className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-concrete-500" />
                  <div className="text-xs text-concrete-400 leading-relaxed">
                    <span className="block text-concrete-200 font-medium mb-0.5">{branch.label}</span>
                    <a
                      href={getDirectionsUrl(branch)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {branch.address}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-accent-blue" />
                <div>
                  <span className="block text-[11px] text-concrete-500">Main Contact</span>
                  <a
                    href={`tel:+91${CONTACT_INFO.mainContact.phone}`}
                    className="text-sm font-semibold text-white hover:text-accent-blue transition-colors"
                  >
                    {CONTACT_INFO.mainContact.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-concrete-500" />
                <div>
                  <span className="block text-[11px] text-concrete-500">Managers</span>
                  <div className="flex flex-col gap-1 mt-0.5">
                    {CONTACT_INFO.managerContacts.map(mgr => (
                      <a
                        key={mgr.id}
                        href={`tel:+91${mgr.phone}`}
                        className="text-sm text-concrete-300 hover:text-white transition-colors"
                      >
                        {mgr.phone}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="pt-1">
                <Link href="/contact" className="text-xs text-accent-blue hover:underline">
                  View All Branches &amp; Map →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-concrete-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-concrete-500">
          <p>© {new Date().getFullYear()} Shiv Shakti Precast. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/designer/compound-wall" className="hover:text-white transition-colors">Wall Designer</Link>
            <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
