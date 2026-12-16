'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import {
  CONTACT_INFO,
  ALL_OFFICES,
  getDirectionsUrl,
  getMapEmbedUrl,
  type OfficeLocation,
} from '@/lib/data/contact'
import { generateWhatsAppUrl } from '@/lib/whatsapp'
import {
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  Building2,
  Navigation,
  Send,
  CheckCircle2,
  UserCheck,
} from 'lucide-react'

export default function ContactPage() {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(CONTACT_INFO.headOffice)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg(null)
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit enquiry')
      }
      setSubmittedId(data.enquiryId)
      setFormData({ name: '', phone: '', email: '', location: '', notes: '' })
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please call or WhatsApp us.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-20 lg:pt-24">
        {/* Header */}
        <div className="bg-charcoal text-white py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">Contact Us</h1>
            <p className="mt-2 text-concrete-400 max-w-2xl">
              Reach our Head Office in Nelamangala or our Bengaluru branch offices for enquiries, site visits, and precast quotations.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10">
            {/* LEFT — Phone Numbers & Offices */}
            <div className="lg:col-span-6 space-y-6">
              {/* Main Contact Number */}
              <div className="bg-charcoal text-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-accent-blue text-white rounded-full mb-2">
                      {CONTACT_INFO.mainContact.label}
                    </span>
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {CONTACT_INFO.mainContact.phone}
                    </p>
                    <p className="text-xs text-concrete-400 mt-1">
                      Direct helpline for quotations &amp; project enquiries
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`tel:+91${CONTACT_INFO.mainContact.phone}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-xl transition-colors"
                    >
                      <Phone className="w-4 h-4" /> Call Now
                    </a>
                    <a
                      href={generateWhatsAppUrl(
                        CONTACT_INFO.mainContact.whatsapp,
                        'Hello Shiv Shakti Precast, I would like to enquire about your precast concrete products.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Manager Contact Numbers */}
              <div className="bg-concrete-50 border border-concrete-200 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <UserCheck className="w-4 h-4 text-accent-blue" />
                  <h2 className="text-xs font-semibold text-concrete-600 uppercase tracking-wider">
                    Manager Contact Numbers
                  </h2>
                </div>
                <div className="divide-y divide-concrete-200">
                  {CONTACT_INFO.managerContacts.map((mgr, idx) => (
                    <div
                      key={mgr.id}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs text-concrete-500">Manager {idx + 1}</p>
                        <a
                          href={`tel:+91${mgr.phone}`}
                          className="text-lg font-bold text-charcoal hover:text-accent-blue transition-colors"
                        >
                          {mgr.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:+91${mgr.phone}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-charcoal hover:bg-charcoal-light rounded-lg transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" /> Call
                        </a>
                        <a
                          href={generateWhatsAppUrl(
                            mgr.whatsapp,
                            'Hello, I am interested in Shiv Shakti Precast products. Please share details.'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Offices: Head Office + Branch Offices */}
              <div className="space-y-4">
                <h2 className="text-xs font-semibold text-concrete-600 uppercase tracking-wider px-1">
                  Our Offices
                </h2>

                {ALL_OFFICES.map(office => {
                  const isHead = office.id === 'head-office'
                  const isSelected = selectedOffice.id === office.id
                  return (
                    <div
                      key={office.id}
                      className={`rounded-2xl p-5 border transition-all ${
                        isSelected
                          ? 'bg-white border-accent-blue shadow-sm'
                          : 'bg-concrete-50 border-concrete-200 hover:border-concrete-300'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isHead ? 'bg-accent-blue text-white' : 'bg-accent-blue/10 text-accent-blue'
                          }`}
                        >
                          {isHead ? <Building2 className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="text-sm font-bold text-charcoal">{office.label}</h3>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                                isHead
                                  ? 'bg-accent-blue/10 text-accent-blue'
                                  : 'bg-concrete-200 text-concrete-700'
                              }`}
                            >
                              {office.badge}
                            </span>
                          </div>
                          <p className="text-sm text-concrete-600 leading-relaxed">{office.address}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedOffice(office)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                                isSelected
                                  ? 'bg-charcoal text-white'
                                  : 'bg-white border border-concrete-300 text-charcoal hover:bg-concrete-100'
                              }`}
                            >
                              <MapPin className="w-3.5 h-3.5" />
                              {isSelected ? 'Showing on Map' : 'View on Map'}
                            </button>
                            <a
                              href={getDirectionsUrl(office)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-accent-blue bg-accent-blue/10 hover:bg-accent-blue/20 rounded-lg transition-colors"
                            >
                              <Navigation className="w-3.5 h-3.5" /> Get Directions
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Working Hours */}
                <div className="flex items-center gap-4 bg-concrete-50 border border-concrete-200 rounded-2xl p-4">
                  <div className="w-10 h-10 bg-accent-blue/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-accent-blue" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal">Working Hours</h4>
                    <p className="text-sm text-concrete-500">{CONTACT_INFO.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — Interactive Office Map + Enquiry Form */}
            <div className="lg:col-span-6 space-y-6">
              {/* Map Switcher + Embed */}
              <div className="bg-concrete-50 border border-concrete-200 rounded-2xl overflow-hidden">
                <div className="p-3 bg-white border-b border-concrete-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_OFFICES.map(office => (
                      <button
                        key={office.id}
                        type="button"
                        onClick={() => setSelectedOffice(office)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                          selectedOffice.id === office.id
                            ? 'bg-charcoal text-white'
                            : 'bg-concrete-100 text-concrete-600 hover:bg-concrete-200'
                        }`}
                      >
                        {office.label}
                      </button>
                    ))}
                  </div>
                  <a
                    href={getDirectionsUrl(selectedOffice)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent-blue hover:underline"
                  >
                    Open in Google Maps <Navigation className="w-3 h-3" />
                  </a>
                </div>
                <div className="w-full h-72 bg-concrete-100">
                  <iframe
                    key={selectedOffice.id}
                    title={selectedOffice.label}
                    src={getMapEmbedUrl(selectedOffice)}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="px-4 py-2.5 bg-white border-t border-concrete-200 text-xs text-concrete-600">
                  <strong className="text-charcoal">{selectedOffice.label}:</strong> {selectedOffice.address}
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-concrete-50 border border-concrete-200 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-charcoal mb-1">Send an Enquiry</h3>
                <p className="text-xs text-concrete-500 mb-5">
                  Share your requirement and our team will call you back shortly.
                </p>

                {submittedId ? (
                  <div className="text-center py-8 bg-white rounded-xl border border-concrete-200 p-6">
                    <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
                    <h4 className="text-lg font-bold text-charcoal">Enquiry Received!</h4>
                    <p className="text-sm text-concrete-500 mt-1">
                      Reference ID: <span className="font-mono font-semibold text-charcoal">{submittedId}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedId(null)}
                      className="mt-4 px-4 py-2 text-xs font-semibold text-accent-blue border border-accent-blue/30 rounded-lg hover:bg-accent-blue/10"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-concrete-600 mb-1">Name *</label>
                        <input
                          required
                          value={formData.name}
                          onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                          placeholder="Your full name"
                          className="w-full px-3 py-2 text-sm bg-white border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-concrete-600 mb-1">Phone *</label>
                        <input
                          required
                          value={formData.phone}
                          onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                          placeholder="10-digit mobile number"
                          className="w-full px-3 py-2 text-sm bg-white border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-concrete-600 mb-1">Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                          placeholder="you@example.com"
                          className="w-full px-3 py-2 text-sm bg-white border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-concrete-600 mb-1">Site Location</label>
                        <input
                          value={formData.location}
                          onChange={e => setFormData(p => ({ ...p, location: e.target.value }))}
                          placeholder="Area / City"
                          className="w-full px-3 py-2 text-sm bg-white border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-concrete-600 mb-1">Requirement / Message</label>
                      <textarea
                        rows={4}
                        value={formData.notes}
                        onChange={e => setFormData(p => ({ ...p, notes: e.target.value }))}
                        placeholder="Compound wall length, height, fencing poles, drainage cover, or room requirement..."
                        className="w-full px-3 py-2 text-sm bg-white border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-accent-blue hover:bg-accent-blue-dark rounded-xl transition-colors disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      {submitting ? 'Sending...' : 'Send Enquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
