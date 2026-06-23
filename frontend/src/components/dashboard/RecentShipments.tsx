import { Eye } from 'lucide-react'
import { Shipment } from '@/types'
import { getStatusColor, formatDate } from '@/utils'
import { useNavigate } from 'react-router-dom'

interface Props { shipments: Shipment[] }

export default function RecentShipments({ shipments }: Props) {
  const navigate = useNavigate()

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800">Recent Shipments</h3>
        <button
          onClick={() => navigate('/shipments')}
          className="bg-trackon-red text-white text-xs font-medium px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="table-header text-left pb-3 pr-4">AWB Number</th>
              <th className="table-header text-left pb-3 pr-4">Customer Name</th>
              <th className="table-header text-left pb-3 pr-4">Destination</th>
              <th className="table-header text-left pb-3 pr-4">Status</th>
              <th className="table-header text-left pb-3 pr-4">Date</th>
              <th className="table-header text-left pb-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {shipments.map(s => (
              <tr key={s._id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-4 text-sm font-medium text-gray-800">{s.awbNumber}</td>
                <td className="py-3 pr-4 text-sm text-gray-600">{s.receiverName}</td>
                <td className="py-3 pr-4 text-sm text-gray-600">{s.destination}</td>
                <td className="py-3 pr-4">
                  <span className={`status-badge ${getStatusColor(s.status)}`}>{s.status}</span>
                </td>
                <td className="py-3 pr-4 text-sm text-gray-500">{formatDate(s.updatedAt)}</td>
                <td className="py-3">
                  <button
                    onClick={() => navigate(`/tracking?awb=${s.awbNumber}`)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-trackon-orange"
                  >
                    <Eye size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
