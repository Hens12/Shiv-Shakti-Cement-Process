'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/data/contact'
import { generateWhatsAppUrl } from '@/lib/whatsapp'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/designer/compound-wall', label: 'Design Your Wall' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const whatsappUrl = generateWhatsAppUrl(
    CONTACT_INFO.mainContact.whatsapp,
    'Hello Shiv Shakti Precast, I would like to enquire about your precast concrete products.'
  )

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-concrete-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/images/logo.png"
              alt="Shiv Shakti Precast"
              width={44}
              height={44}
              className="w-10 h-10 lg:w-11 lg:h-11 object-contain rounded-full"
            />
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-charcoal tracking-tight">
                Shiv Shakti
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-concrete-500 -mt-0.5">
                Precast Concrete
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm rounded-lg transition-all ${
                    active
                      ? 'bg-accent-blue/10 text-accent-blue font-semibold'
                      : 'text-concrete-600 font-medium hover:text-charcoal hover:bg-concrete-100'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-accent-blue rounded-full" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Right CTAs */}
          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <Link
              href="/designer/compound-wall"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
            >
              Design Your Wall
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-concrete-700 hover:text-charcoal"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-concrete-200 bg-white animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(link => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-4 py-3 text-base rounded-lg transition-colors ${
                    active
                      ? 'bg-accent-blue/10 text-accent-blue font-semibold border-l-4 border-accent-blue'
                      : 'font-medium text-concrete-700 hover:text-charcoal hover:bg-concrete-50'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-green-600 rounded-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
              <Link
                href="/designer/compound-wall"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-accent-blue rounded-lg"
              >
                Design Your Wall
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
