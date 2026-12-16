'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import ConfigControls from '@/components/configurator/ConfigControls'
import ConfigSummary from '@/components/configurator/ConfigSummary'
import { useConfiguratorStore, PANEL_DESIGNS } from '@/lib/configuration/store'
import { CONTACT_INFO } from '@/lib/data/contact'
import { generateWhatsAppUrl } from '@/lib/whatsapp'
import { MessageCircle, Share2, Send } from 'lucide-react'
import { useState } from 'react'

const ConfiguratorViewer = dynamic(
  () => import('@/components/three/ConfiguratorViewer'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-concrete-100 animate-pulse flex items-center justify-center rounded-xl">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-accent-blue border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span className="text-sm text-concrete-400">Preparing 3D Model...</span>
        </div>
      </div>
    ),
  }
)

export default function CompoundWallDesigner() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quoteSent, setQuoteSent] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', location: '', notes: '' })
  const store = useConfiguratorStore()

  const panelDesign = PANEL_DESIGNS.find(d => d.id === store.panelDesignId)
  const calc = store.getCalculation()

  const handleShare = () => {
    const data = store.serialize()
    const url = `${window.location.origin}/designer/share/${data}`
    navigator.clipboard.writeText(url).then(() => {
      alert('Configuration link copied to clipboard!')
    }).catch(() => {
      prompt('Copy this link:', url)
    })
  }

  const handleWhatsApp = () => {
    const msg = `Hello, I am interested in your Compound Wall.\n\nMy configuration:\n\nLength: ${store.wallLength} ${store.unit}\nHeight: ${store.wallHeight} ${store.unit}\nPanel Design: ${panelDesign?.name}\nPost Height: ${store.postHeight} ${store.unit}\nTotal Panels: ${calc.totalPanels}\nTotal Posts: ${calc.numberOfPosts}\n\nPlease provide quotation.`
    const url = generateWhatsAppUrl(CONTACT_INFO.mainContact.whatsapp, msg)
    window.open(url, '_blank')
  }

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would POST to /api/enquiries
    console.log('Quote request:', { ...formData, config: store.serialize() })
    setQuoteSent(true)
    setTimeout(() => {
      setQuoteOpen(false)
      setQuoteSent(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-concrete-50">
      <Navbar />

      <div className="pt-16 lg:pt-20">
        {/* Header bar */}
        <div className="bg-white border-b border-concrete-200 px-4 py-3">
          <div className="max-w-[1800px] mx-auto flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-charcoal">Compound Wall Designer</h1>
              <p className="text-xs text-concrete-500">Configure and visualize your wall in real-time 3D</p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-concrete-600 bg-concrete-100 hover:bg-concrete-200 rounded-lg transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" /> Share
              </button>
              <button
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </button>
              <button
                onClick={() => setQuoteOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
              >
                <Send className="w-3.5 h-3.5" /> Request Quote
              </button>
            </div>
          </div>
        </div>

        {/* Main layout */}
        <div className="max-w-[1800px] mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-8rem)]">
          {/* LEFT — Controls (scrollable) */}
          <aside className="w-full lg:w-80 xl:w-96 bg-white border-r border-concrete-200 overflow-y-auto lg:h-[calc(100vh-8rem)] order-2 lg:order-1">
            <ConfigControls />
          </aside>

          {/* CENTER — 3D Viewer */}
          <div className="flex-1 p-3 lg:p-4 order-1 lg:order-2 min-h-[400px] lg:min-h-0">
            <ConfiguratorViewer className="w-full h-[400px] sm:h-[500px] lg:h-full" />
          </div>

          {/* RIGHT — Summary */}
          <aside className="w-full lg:w-72 xl:w-80 bg-white border-l border-concrete-200 overflow-y-auto lg:h-[calc(100vh-8rem)] order-3">
            <ConfigSummary />

            {/* Mobile action buttons */}
            <div className="p-4 lg:hidden border-t border-concrete-200 space-y-2">
              <button
                onClick={() => setQuoteOpen(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-accent-blue rounded-xl"
              >
                <Send className="w-4 h-4" /> Request Quote
              </button>
              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-green-600 rounded-xl"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </button>
              <button
                onClick={handleShare}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-concrete-600 border border-concrete-300 rounded-xl"
              >
                <Share2 className="w-4 h-4" /> Share Configuration
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Quote Modal */}
      {quoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold text-charcoal mb-1">Request Quotation</h2>
              <p className="text-sm text-concrete-500 mb-6">Your wall configuration will be automatically attached.</p>

              {quoteSent ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-charcoal">Quote Request Sent!</h3>
                  <p className="text-sm text-concrete-500 mt-2">We will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-concrete-600 mb-1">Name *</label>
                    <input
                      required
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-concrete-600 mb-1">Phone Number *</label>
                    <input
                      required
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-concrete-600 mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-concrete-600 mb-1">Location</label>
                    <input
                      value={formData.location}
                      onChange={e => setFormData(p => ({ ...p, location: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-concrete-600 mb-1">Additional Notes</label>
                    <textarea
                      value={formData.notes}
                      onChange={e => setFormData(p => ({ ...p, notes: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue resize-none"
                    />
                  </div>

                  {/* Config summary in modal */}
                  <div className="bg-concrete-50 border border-concrete-200 rounded-lg p-3">
                    <h4 className="text-xs font-semibold text-concrete-600 mb-2">Attached Configuration</h4>
                    <div className="grid grid-cols-2 gap-1 text-[11px] text-concrete-500">
                      <span>Length: {store.wallLength} {store.unit}</span>
                      <span>Height: {store.wallHeight} {store.unit}</span>
                      <span>Design: {panelDesign?.name}</span>
                      <span>Posts: {calc.numberOfPosts}</span>
                      <span>Panels: {calc.totalPanels}</span>
                      <span>Post Height: {store.postHeight} {store.unit}</span>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setQuoteOpen(false)}
                      className="flex-1 px-4 py-2.5 text-sm font-medium text-concrete-600 border border-concrete-300 rounded-xl hover:bg-concrete-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-xl"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
