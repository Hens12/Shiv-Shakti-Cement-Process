import { MessageSquare } from 'lucide-react'

const statuses = ['ALL', 'NEW', 'CONTACTED', 'QUOTED', 'COMPLETED', 'CANCELLED']

export default function AdminEnquiriesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-charcoal mb-6">Enquiries</h1>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {statuses.map(s => (
          <button
            key={s}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors
              ${s === 'ALL' ? 'bg-charcoal text-white' : 'bg-concrete-100 text-concrete-600 hover:bg-concrete-200'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white border border-concrete-200 rounded-xl p-8">
        <div className="text-center">
          <MessageSquare className="w-12 h-12 text-concrete-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-charcoal mb-1">No Enquiries Yet</h3>
          <p className="text-sm text-concrete-500">
            Enquiries from customers will appear here when they request quotes through the website or WhatsApp.
          </p>
        </div>
      </div>
    </div>
  )
}
