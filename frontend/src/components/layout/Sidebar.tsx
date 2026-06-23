import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, PackagePlus, Users, Search,
  BarChart2, Settings, UserCog, LogOut
} from 'lucide-react'
import TrackonLogo from '../TrackonLogo'
import { useAuth } from '@/context/AuthContext'

interface SidebarProps {
  collapsed: boolean
  onClose?: () => void
}

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/shipments', icon: Package, label: 'Shipments' },
  { to: '/shipments/new', icon: PackagePlus, label: 'Add Shipment' },
  { to: '/customers', icon: Users, label: 'Customers' },
  { to: '/tracking', icon: Search, label: 'Tracking' },
  { to: '/reports', icon: BarChart2, label: 'Reports' },
  { to: '/settings', icon: Settings, label: 'Settings' },
  { to: '/users', icon: UserCog, label: 'Users' },
]

export default function Sidebar({ collapsed, onClose }: SidebarProps) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && onClose && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-30
          flex flex-col bg-white border-r border-gray-100
          transition-all duration-300 ease-in-out h-screen
          ${collapsed ? '-translate-x-full lg:translate-x-0 lg:w-[70px]' : 'translate-x-0 w-[260px]'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-100 h-[70px]">
          {collapsed ? (
            <div className="flex justify-center w-full">
              {/* Icon-only logo when collapsed */}
              <TrackonLogo size="sm" iconOnly={true} />
            </div>
          ) : (
            <TrackonLogo size="sm" />
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-trackon-red text-white'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } ${collapsed ? 'justify-center' : ''}`
              }
              onClick={onClose}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Delivery illustration */}
        {!collapsed && (
          <div className="px-4 py-2">
            <div className="rounded-xl overflow-hidden bg-gradient-to-br from-orange-50 to-red-50 p-3 flex justify-center">
              <svg viewBox="0 0 160 100" width="140" xmlns="http://www.w3.org/2000/svg">
                {/* Delivery person */}
                <circle cx="40" cy="25" r="10" fill="#F3A07A" />
                <rect x="30" y="35" width="20" height="28" rx="4" fill="#B51E23" />
                <rect x="26" y="37" width="8" height="18" rx="3" fill="#B51E23" />
                <rect x="46" y="37" width="8" height="18" rx="3" fill="#B51E23" />
                <rect x="30" y="63" width="8" height="18" rx="3" fill="#333" />
                <rect x="42" y="63" width="8" height="18" rx="3" fill="#333" />
                <rect x="24" y="75" width="12" height="5" rx="2" fill="#222" />
                <rect x="40" y="75" width="12" height="5" rx="2" fill="#222" />
                {/* Cap */}
                <ellipse cx="40" cy="17" rx="11" ry="5" fill="#B51E23" />
                <rect x="29" y="14" width="22" height="4" rx="2" fill="#B51E23" />
                {/* Box */}
                <rect x="50" y="48" width="24" height="22" rx="3" fill="#F37021" />
                <rect x="50" y="48" width="24" height="5" rx="2" fill="#D4601A" />
                <line x1="62" y1="48" x2="62" y2="70" stroke="#D4601A" strokeWidth="1.5" />
                {/* Truck */}
                <rect x="75" y="50" width="60" height="30" rx="4" fill="#B51E23" />
                <rect x="115" y="42" width="22" height="38" rx="4" fill="#CC2A2F" />
                <rect x="118" y="45" width="16" height="16" rx="2" fill="#A8DEFF" opacity="0.8" />
                <circle cx="90" cy="82" r="7" fill="#333" />
                <circle cx="90" cy="82" r="3" fill="#999" />
                <circle cx="122" cy="82" r="7" fill="#333" />
                <circle cx="122" cy="82" r="3" fill="#999" />
                <text x="95" y="70" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">TRACKON</text>
                {/* Ground */}
                <rect x="0" y="88" width="160" height="4" rx="2" fill="#E5E7EB" />
              </svg>
            </div>
          </div>
        )}

        {/* Logout */}
        <div className="px-2 py-3 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-trackon-red transition-colors duration-150 w-full ${collapsed ? 'justify-center' : ''}`}
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
