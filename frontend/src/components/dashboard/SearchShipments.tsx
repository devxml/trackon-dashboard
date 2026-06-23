import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Shipment } from '@/types'
import { getStatusColor, formatDate } from '@/utils'
import { useNavigate } from 'react-router-dom'

interface Props { shipments: Shipment[] }

export default function SearchShipments({ shipments }: Props) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const filtered = query
    ? shipments.filter(s =>
        s.awbNumber.toLowerCase().includes(query.toLowerCase()) ||
        s.receiverName.toLowerCase().includes(query.toLowerCase()) ||
        s.senderName.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 10)
    : shipments.slice(0, 5)

  return (
    <div className="card p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Search Shipments</h3>
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Enter AWB Number or Customer Name"
            className="input-field pl-3 pr-10 w-full"
          />
        </div>
        <button className="btn-primary px-5">
          <Search size={16} />
          <span>Search</span>
        </button>
        <button className="btn-secondary">
          <SlidersHorizontal size={16} />
          <span className="hidden sm:inline">Advanced Filter</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="table-header text-left pb-3 pr-4">AWB Number</th>
              <th className="table-header text-left pb-3 pr-4">Customer Name</th>
              <th className="table-header text-left pb-3 pr-4">Mobile</th>
              <th className="table-header text-left pb-3 pr-4">Destination</th>
              <th className="table-header text-left pb-3 pr-4">Status</th>
              <th className="table-header text-left pb-3">Last Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(s => (
              <tr
                key={s._id}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => navigate(`/tracking?awb=${s.awbNumber}`)}
              >
                <td className="py-3 pr-4 text-sm font-medium text-gray-800">{s.awbNumber}</td>
                <td className="py-3 pr-4 text-sm text-gray-600">{s.receiverName}</td>
                <td className="py-3 pr-4 text-sm text-gray-500">{s.receiverPhone}</td>
                <td className="py-3 pr-4 text-sm text-gray-600">{s.destination}</td>
                <td className="py-3 pr-4">
                  <span className={`status-badge ${getStatusColor(s.status)}`}>{s.status}</span>
                </td>
                <td className="py-3 text-sm text-gray-500">{formatDate(s.updatedAt, true)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
