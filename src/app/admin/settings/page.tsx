'use client'

import { useState } from 'react'
import { Save, Phone, MapPin, MessageCircle, Building2 } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/data/contact'

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    companyName: CONTACT_INFO.companyName,
    description: 'Precast Concrete Solutions Built for Strength & Style',
    mainContact: CONTACT_INFO.mainContact.phone,
    managerPhone1: CONTACT_INFO.managerContacts[0]?.phone || '',
    managerPhone2: CONTACT_INFO.managerContacts[1]?.phone || '',
    managerPhone3: CONTACT_INFO.managerContacts[2]?.phone || '',
    whatsapp: CONTACT_INFO.mainContact.phone,
    headOffice: CONTACT_INFO.headOffice.address,
    branchOffice1: CONTACT_INFO.branchOffices[0]?.address || '',
    branchOffice2: CONTACT_INFO.branchOffices[1]?.address || '',
    workingHours: CONTACT_INFO.workingHours,
  })
  const [saved, setSaved] = useState(false)

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-charcoal">Settings</h1>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors"
        >
          <Save className="w-4 h-4" /> {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Company Info */}
        <div className="bg-white border border-concrete-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-4">Company Information</h2>
          <div className="space-y-4">
            <SettingField label="Company Name" value={settings.companyName} onChange={v => handleChange('companyName', v)} />
            <SettingField label="Description" value={settings.description} onChange={v => handleChange('description', v)} />
            <SettingField label="Working Hours" value={settings.workingHours} onChange={v => handleChange('workingHours', v)} />
          </div>
        </div>

        {/* Contact Numbers */}
        <div className="bg-white border border-concrete-200 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-4">Contact Numbers</h2>
          <div className="space-y-4">
            <SettingField label="Main Contact Number" value={settings.mainContact} onChange={v => handleChange('mainContact', v)} icon={<Phone className="w-4 h-4" />} />
            <SettingField label="Manager Contact Number 1" value={settings.managerPhone1} onChange={v => handleChange('managerPhone1', v)} icon={<Phone className="w-4 h-4" />} />
            <SettingField label="Manager Contact Number 2" value={settings.managerPhone2} onChange={v => handleChange('managerPhone2', v)} icon={<Phone className="w-4 h-4" />} />
            <SettingField label="Manager Contact Number 3" value={settings.managerPhone3} onChange={v => handleChange('managerPhone3', v)} icon={<Phone className="w-4 h-4" />} />
            <SettingField label="WhatsApp Number" value={settings.whatsapp} onChange={v => handleChange('whatsapp', v)} icon={<MessageCircle className="w-4 h-4" />} />
          </div>
        </div>

        {/* Office Locations */}
        <div className="bg-white border border-concrete-200 rounded-xl p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-4">Office Locations</h2>
          <div className="space-y-4">
            <SettingField label="Head Office Address" value={settings.headOffice} onChange={v => handleChange('headOffice', v)} icon={<Building2 className="w-4 h-4" />} />
            <SettingField label="Branch Office 1 Address" value={settings.branchOffice1} onChange={v => handleChange('branchOffice1', v)} icon={<MapPin className="w-4 h-4" />} />
            <SettingField label="Branch Office 2 Address" value={settings.branchOffice2} onChange={v => handleChange('branchOffice2', v)} icon={<MapPin className="w-4 h-4" />} />
          </div>
        </div>
      </div>
    </div>
  )
}

function SettingField({ label, value, onChange, icon }: { label: string; value: string; onChange: (v: string) => void; icon?: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-concrete-600 mb-1">{label}</label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-concrete-400">
            {icon}
          </div>
        )}
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`w-full py-2 text-sm border border-concrete-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue/30 focus:border-accent-blue
            ${icon ? 'pl-9 pr-3' : 'px-3'}`}
        />
      </div>
    </div>
  )
}
