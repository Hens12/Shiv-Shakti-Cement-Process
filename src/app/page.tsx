'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { categories } from '@/lib/data/products'
import { CONTACT_INFO } from '@/lib/data/contact'
import { generateWhatsAppUrl } from '@/lib/whatsapp'
import { ArrowRight, Box, Ruler, Phone, MessageCircle } from 'lucide-react'

const HeroViewer = dynamic(() => import('@/components/three/HeroViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-concrete-100 animate-pulse flex items-center justify-center">
      <span className="text-sm text-concrete-400">Loading 3D Preview...</span>
    </div>
  ),
})

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* ========== HERO ========== */}
      <section className="relative pt-20 lg:pt-24 min-h-[90vh] flex items-center bg-gradient-to-br from-white via-concrete-50 to-concrete-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-blue/10 text-accent-blue text-xs font-medium rounded-full mb-6">
                <Box className="w-3.5 h-3.5" />
                3D Product Configurator
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-charcoal leading-[1.1] tracking-tight">
                Precast Concrete
                <br />
                Solutions Built for
                <br />
                <span className="text-accent-blue">Strength & Style</span>
              </h1>

              <p className="mt-6 text-lg text-concrete-600 max-w-lg leading-relaxed">
                Premium manufacturer of compound walls, drainage covers, fencing poles,
                door frames, and complete precast rooms. Design your compound wall in real-time 3D.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/designer/compound-wall"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-xl transition-all shadow-lg shadow-accent-blue/25 hover:shadow-xl hover:shadow-accent-blue/30"
                >
                  Design Your Compound Wall
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-charcoal bg-white border border-concrete-300 hover:border-concrete-400 rounded-xl transition-all"
                >
                  Explore Products
                </Link>
              </div>
            </div>

            {/* 3D Viewer */}
            <div className="relative h-[350px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl shadow-concrete-400/20 animate-slide-up">
              <HeroViewer />
            </div>
          </div>
        </div>
      </section>

      {/* ========== CATEGORIES ========== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-charcoal tracking-tight">
              Explore Our Products
            </h2>
            <p className="mt-3 text-concrete-500 max-w-2xl mx-auto">
              From compound walls to complete precast rooms — quality you can trust.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(cat => (
              <Link
                key={cat.code}
                href={`/products/${cat.slug}`}
                className="group relative bg-white border border-concrete-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-concrete-300/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="text-xs font-medium text-white/70 uppercase tracking-wider">
                      {cat.code}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-charcoal group-hover:text-accent-blue transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-concrete-500 line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium bg-concrete-100 text-concrete-600 rounded-md">
                      <Box className="w-3 h-3" /> View 3D
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium bg-accent-blue/10 text-accent-blue rounded-md">
                      View Products <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section className="py-20 bg-concrete-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Box,
                title: '3D Product Configurator',
                desc: 'Design your compound wall in real-time 3D. Choose length, height, panel designs, and see it come to life instantly.',
              },
              {
                icon: Ruler,
                title: 'Precise Calculations',
                desc: 'Get exact component counts — posts, panels, caps — automatically calculated based on your wall configuration.',
              },
              {
                icon: Phone,
                title: 'Instant Enquiry',
                desc: 'Request quotation directly via WhatsApp or our contact form. Your configuration is automatically attached.',
              },
            ].map(feat => (
              <div key={feat.title} className="bg-white border border-concrete-200 rounded-2xl p-8">
                <div className="w-12 h-12 bg-accent-blue/10 rounded-xl flex items-center justify-center mb-5">
                  <feat.icon className="w-6 h-6 text-accent-blue" />
                </div>
                <h3 className="text-lg font-bold text-charcoal mb-2">{feat.title}</h3>
                <p className="text-sm text-concrete-500 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Ready to Build Your Compound Wall?
          </h2>
          <p className="mt-4 text-concrete-400 text-lg">
            Use our 3D configurator to design your perfect wall and get an instant component estimate.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/designer/compound-wall"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-xl transition-all"
            >
              Start Designing <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={generateWhatsAppUrl(
                CONTACT_INFO.mainContact.whatsapp,
                'Hello Shiv Shakti Precast, I would like to enquire about a Compound Wall quotation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
