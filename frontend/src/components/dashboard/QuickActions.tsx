import { Plus, Search, UserPlus, FileBarChart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function QuickActions() {
  const navigate = useNavigate()

  const actions = [
    { label: 'Add New Shipment', icon: Plus, onClick: () => navigate('/shipments/new'), color: 'text-trackon-orange' },
    { label: 'Search Shipment', icon: Search, onClick: () => navigate('/tracking'), color: 'text-trackon-orange' },
    { label: 'Add Customer', icon: UserPlus, onClick: () => navigate('/customers'), color: 'text-trackon-orange' },
    { label: 'Generate Report', icon: FileBarChart, onClick: () => navigate('/reports'), color: 'text-trackon-orange' },
  ]

  return (
    <div className="card p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map(({ label, icon: Icon, onClick, color }) => (
          <button
            key={label}
            onClick={onClick}
            className="flex flex-col items-center gap-2 p-3 border border-orange-100 rounded-xl hover:bg-orange-50 hover:border-trackon-orange transition-all duration-150 group"
          >
            <div className="w-8 h-8 rounded-full bg-trackon-orange-light flex items-center justify-center">
              <Icon size={16} className={color} />
            </div>
            <span className="text-xs font-medium text-trackon-orange text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
