import { useState } from 'react'
import { Save, Building2, Bell, Shield, Database } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function Settings() {
  const { user } = useAuth()
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Branch Info */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Building2 size={18} className="text-trackon-orange" />
          <h3 className="font-semibold text-gray-800">Branch Information</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Branch Name', value: 'Trackon Meerut Branch' },
            { label: 'Branch Code', value: 'MRT-001' },
            { label: 'Contact Email', value: 'meerut@trackon.in' },
            { label: 'Contact Phone', value: '+91 98765 43210' },
            { label: 'City', value: 'Meerut, Uttar Pradesh' },
            { label: 'PIN Code', value: '250001' },
          ].map(({ label, value }) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input className="input-field" defaultValue={value} />
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Bell size={18} className="text-trackon-orange" />
          <h3 className="font-semibold text-gray-800">Notifications</h3>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Email notifications for new shipments', defaultChecked: true },
            { label: 'SMS alerts for delivery failures', defaultChecked: true },
            { label: 'Daily summary report', defaultChecked: false },
            { label: 'Weekly performance digest', defaultChecked: true },
          ].map(({ label, defaultChecked }) => (
            <label key={label} className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked={defaultChecked} className="w-4 h-4 accent-trackon-red" />
              <span className="text-sm text-gray-700">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Account */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} className="text-trackon-orange" />
          <h3 className="font-semibold text-gray-800">Your Account</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
            <input className="input-field" defaultValue={user?.name} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" className="input-field" defaultValue={user?.email} disabled />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input type="password" className="input-field" placeholder="Leave blank to keep current" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input type="password" className="input-field" placeholder="Confirm new password" />
          </div>
        </div>
      </div>

      {/* API */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Database size={18} className="text-trackon-orange" />
          <h3 className="font-semibold text-gray-800">API Configuration</h3>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">API Base URL</label>
            <input className="input-field font-mono text-xs" defaultValue="https://api.trackon.in/v1" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
            <input className="input-field font-mono text-xs" type="password" defaultValue="tk_live_xxxxxxxxxxxxxxxx" />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={handleSave} className={`btn-primary ${saved ? 'bg-green-600 hover:bg-green-700' : ''}`}>
          <Save size={16} />
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>
    </div>
  )
}
