import { useState } from 'react'
import { Plus, Edit, ToggleLeft, ToggleRight, Shield, User, Truck } from 'lucide-react'
import { mockUsers } from '@/services/mockData'
import { formatDate } from '@/utils'
import { UserRole } from '@/types'

const roleColors: Record<UserRole, string> = {
  admin: 'bg-red-100 text-trackon-red',
  operator: 'bg-blue-100 text-blue-700',
  delivery_staff: 'bg-orange-100 text-trackon-orange',
}

const roleIcons: Record<UserRole, React.ReactNode> = {
  admin: <Shield size={12} />,
  operator: <User size={12} />,
  delivery_staff: <Truck size={12} />,
}

export default function Users() {
  const [users, setUsers] = useState(mockUsers)
  const [showAdd, setShowAdd] = useState(false)

  const toggleActive = (id: string) => {
    setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: !u.isActive } : u))
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-800">User Management</h2>
          <p className="text-sm text-gray-500 mt-0.5">Admin access only</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary text-sm">
          <Plus size={15} />
          Add User
        </button>
      </div>

      {showAdd && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Create New User</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input className="input-field" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className="input-field" placeholder="user@trackon.in" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select className="input-field">
                <option value="operator">Operator</option>
                <option value="delivery_staff">Delivery Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" className="input-field" placeholder="••••••••" />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => { setShowAdd(false); alert('User created! (Demo mode)') }} className="btn-primary text-sm">
              Create User
            </button>
            <button onClick={() => setShowAdd(false)} className="btn-secondary text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Users', value: users.length, color: 'bg-blue-50 text-blue-700' },
          { label: 'Active', value: users.filter(u => u.isActive).length, color: 'bg-green-50 text-green-700' },
          { label: 'Inactive', value: users.filter(u => !u.isActive).length, color: 'bg-red-50 text-trackon-red' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`card p-4 text-center`}>
            <p className={`text-2xl font-bold ${color.split(' ')[1]}`}>{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['User', 'Email', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                  <th key={h} className="table-header text-left px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map(u => (
                <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-trackon-red flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {u.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`status-badge ${roleColors[u.role]} gap-1`}>
                      {roleIcons[u.role]}
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`status-badge ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-gray-100 text-blue-500 transition-colors"><Edit size={14} /></button>
                      <button
                        onClick={() => toggleActive(u._id)}
                        className={`p-1.5 rounded transition-colors ${u.isActive ? 'hover:bg-red-50 text-trackon-red' : 'hover:bg-green-50 text-green-600'}`}
                      >
                        {u.isActive ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
