import { useState } from 'react'
import { Search, Plus, Edit, Eye } from 'lucide-react'
import { mockCustomers } from '@/services/mockData'
import { formatDate } from '@/utils'

const PAGE_SIZE = 12

export default function Customers() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [showAdd, setShowAdd] = useState(false)

  const filtered = mockCustomers.filter(c => {
    const q = query.toLowerCase()
    return !q || c.name.toLowerCase().includes(q) || c.mobile.includes(q) || c.email.toLowerCase().includes(q)
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={e => { setQuery(e.target.value); setPage(1) }}
            placeholder="Search by name, mobile or email..."
            className="input-field pl-9 w-64"
          />
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary text-sm">
          <Plus size={15} />
          Add Customer
        </button>
      </div>

      {showAdd && (
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Add New Customer</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {['Full Name', 'Mobile Number', 'Email Address', 'Address'].map(f => (
              <div key={f}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f}</label>
                <input className="input-field" placeholder={f} />
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => { setShowAdd(false); alert('Customer added! (Demo mode)') }}
              className="btn-primary text-sm"
            >
              Save Customer
            </button>
            <button onClick={() => setShowAdd(false)} className="btn-secondary text-sm">Cancel</button>
          </div>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">All Customers</h2>
          <span className="text-sm text-gray-500">{filtered.length} customers</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Name', 'Mobile', 'Email', 'Address', 'Total Shipments', 'Member Since', 'Actions'].map(h => (
                  <th key={h} className="table-header text-left px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map(c => (
                <tr key={c._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{c.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 font-mono">{c.mobile}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{c.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 max-w-[160px] truncate">{c.address}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-trackon-orange-light text-trackon-orange text-xs font-bold">
                      {c.totalShipments}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">{formatDate(c.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-gray-100 text-trackon-orange transition-colors"><Eye size={14} /></button>
                      <button className="p-1.5 rounded hover:bg-gray-100 text-blue-500 transition-colors"><Edit size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40">Prev</button>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
