import { Menu, Bell, ChevronDown } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLocation } from 'react-router-dom'

interface HeaderProps {
  onMenuToggle: () => void
}

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/shipments': 'Shipments',
  '/shipments/new': 'Add Shipment',
  '/customers': 'Customers',
  '/tracking': 'Tracking',
  '/reports': 'Reports',
  '/settings': 'Settings',
  '/users': 'Users',
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const { user } = useAuth()
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'Dashboard'

  return (
    <header className="h-[70px] bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-trackon-orange rounded-full" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-gray-200 cursor-pointer hover:bg-gray-50 rounded-lg px-2 py-1.5 transition-colors">
          <div className="w-8 h-8 rounded-full bg-trackon-red flex items-center justify-center text-white text-sm font-semibold">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-gray-800 leading-tight">{user?.name || 'Admin User'}</div>
            <div className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ') || 'Administrator'}</div>
          </div>
          <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
        </div>
      </div>
    </header>
  )
}
