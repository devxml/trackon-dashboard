import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Download, Eye, Edit, Trash2, Filter } from 'lucide-react'
import { mockShipments } from '@/services/mockData'
import { getStatusColor, formatDate, exportToCSV } from '@/utils'
import { Shipment, ShipmentStatus } from '@/types'

const STATUSES: ShipmentStatus[] = ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery', 'Returned']
const PAGE_SIZE = 15

export default function Shipments() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [destFilter, setDestFilter] = useState<string>('')
  const [page, setPage] = useState(1)

  const destinations = [...new Set(mockShipments.map(s => s.destination))].sort()

  const filtered = mockShipments.filter(s => {
    const q = query.toLowerCase()
    const matchQuery = !q || s.awbNumber.toLowerCase().includes(q) || s.receiverName.toLowerCase().includes(q) || s.senderName.toLowerCase().includes(q)
    const matchStatus = !statusFilter || s.status === statusFilter
    const matchDest = !destFilter || s.destination === destFilter
    return matchQuery && matchStatus && matchDest
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleExport = () => {
    exportToCSV(filtered.map(s => ({
      AWB: s.awbNumber,
      Sender: s.senderName,
      SenderPhone: s.senderPhone,
      Receiver: s.receiverName,
      ReceiverPhone: s.receiverPhone,
      Origin: s.origin,
      Destination: s.destination,
      Package: s.packageType,
      Weight: s.weight,
      Status: s.status,
      Created: s.createdAt,
    })) as Record<string, unknown>[], 'trackon-shipments.csv')
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setPage(1) }}
              placeholder="Search AWB or customer..."
              className="input-field pl-9 w-56"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-gray-400" />
            <select
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
              className="input-field w-40"
            >
              <option value="">All Statuses</option>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
            <select
              value={destFilter}
              onChange={e => { setDestFilter(e.target.value); setPage(1) }}
              className="input-field w-36"
            >
              <option value="">All Cities</option>
              {destinations.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExport} className="btn-secondary text-sm">
            <Download size={15} />
            <span>Export CSV</span>
          </button>
          <button onClick={() => navigate('/shipments/new')} className="btn-primary text-sm">
            <Plus size={15} />
            <span>Add Shipment</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">All Shipments</h2>
          <span className="text-sm text-gray-500">{filtered.length} results</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['AWB Number', 'Sender', 'Receiver', 'Origin', 'Destination', 'Package', 'Weight', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="table-header text-left px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map((s: Shipment) => (
                <tr key={s._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800 whitespace-nowrap">{s.awbNumber}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{s.senderName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{s.receiverName}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{s.origin}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{s.destination}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{s.packageType}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{s.weight} kg</td>
                  <td className="px-4 py-3">
                    <span className={`status-badge ${getStatusColor(s.status)}`}>{s.status}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">{formatDate(s.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => navigate(`/tracking?awb=${s.awbNumber}`)} className="p-1.5 rounded hover:bg-gray-100 text-trackon-orange transition-colors">
                        <Eye size={14} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-gray-100 text-blue-500 transition-colors">
                        <Edit size={14} />
                      </button>
                      <button className="p-1.5 rounded hover:bg-red-50 text-trackon-red transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Prev
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1.5 text-sm border rounded-lg transition-colors ${p === page ? 'bg-trackon-red text-white border-trackon-red' : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  {p}
                </button>
              )
            })}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
