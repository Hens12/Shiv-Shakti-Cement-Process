import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Shield, Award, Truck, Factory, Cog, CheckCircle } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-20 lg:pt-24">
        <div className="bg-charcoal text-white py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">About Us</h1>
            <p className="mt-2 text-concrete-400 max-w-xl">
              Manufacturing premium precast concrete products with precision and quality.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Mission */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-charcoal mb-4">
              Built for Strength. Designed for Style.
            </h2>
            <p className="text-concrete-600 leading-relaxed">
              At Shiv Shakti Precast, we specialize in manufacturing high-quality precast concrete products
              that combine durability, precision, and modern design. Our products are used across residential,
              commercial, and industrial projects throughout India.
            </p>
          </div>

          {/* Values */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Factory, title: 'Modern Manufacturing', desc: 'State-of-the-art manufacturing facility with quality-controlled production processes.' },
              { icon: Shield, title: 'Quality Assurance', desc: 'Every product undergoes rigorous quality testing to ensure strength and durability.' },
              { icon: Cog, title: 'Customization', desc: 'Wide range of designs and sizes. Custom configurations available for special projects.' },
              { icon: Award, title: 'Premium Materials', desc: 'Using high-grade cement and reinforcement for products that last generations.' },
              { icon: Truck, title: 'Reliable Delivery', desc: 'Efficient logistics and timely delivery to project sites across the region.' },
              { icon: CheckCircle, title: 'Expert Installation', desc: 'Guidance and support for proper installation of all precast products.' },
            ].map(item => (
              <div key={item.title} className="bg-concrete-50 border border-concrete-200 rounded-2xl p-6">
                <div className="w-10 h-10 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-accent-blue" />
                </div>
                <h3 className="text-base font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-sm text-concrete-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Products overview */}
          <div className="bg-charcoal rounded-2xl p-8 lg:p-12 text-white">
            <h2 className="text-2xl font-bold mb-6">Our Product Range</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                'Compound Walls with 5+ panel designs',
                'Drainage Covers in multiple sizes',
                'Fencing Poles — Y, Normal, L types',
                'RCC Door Frames',
                'Complete Precast Rooms',
                '3D Design Configurator',
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-accent-blue shrink-0" />
                  <span className="text-sm text-concrete-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
