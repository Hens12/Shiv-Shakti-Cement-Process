import { Package, MessageSquare, Palette, Settings, Box } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

function StatCard({ icon: Icon, label, value, color }: { icon: LucideIcon; label: string; value: string | number; color: string }) {
  return (
    <div className="bg-white border border-concrete-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="text-2xl font-bold text-charcoal">{value}</div>
      <div className="text-xs text-concrete-500 mt-1">{label}</div>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-charcoal mb-6">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Package} label="Total Products" value={8} color="bg-accent-blue/10 text-accent-blue" />
        <StatCard icon={Palette} label="Panel Designs" value={5} color="bg-purple-100 text-purple-600" />
        <StatCard icon={MessageSquare} label="Pending Enquiries" value={0} color="bg-orange-100 text-orange-600" />
        <StatCard icon={Box} label="Saved Configs" value={0} color="bg-green-100 text-green-600" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Enquiries */}
        <div className="bg-white border border-concrete-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-4">Recent Enquiries</h2>
          <div className="text-center py-8">
            <MessageSquare className="w-8 h-8 text-concrete-300 mx-auto mb-2" />
            <p className="text-sm text-concrete-400">No enquiries yet</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-concrete-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-4">Quick Actions</h2>
          <div className="space-y-2">
            {[
              { label: 'Manage Products', href: '/admin/products', icon: Package },
              { label: 'View Enquiries', href: '/admin/enquiries', icon: MessageSquare },
              { label: 'Site Settings', href: '/admin/settings', icon: Settings },
            ].map(action => (
              <a
                key={action.href}
                href={action.href}
                className="flex items-center gap-3 px-4 py-3 text-sm text-concrete-700 bg-concrete-50 hover:bg-concrete-100 rounded-lg transition-colors"
              >
                <action.icon className="w-4 h-4 text-concrete-500" />
                {action.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
