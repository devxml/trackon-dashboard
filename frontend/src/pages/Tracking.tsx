import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, CheckCircle, Clock, Package, Truck, MapPin } from 'lucide-react'
import { mockShipments, mockTrackingEvents } from '@/services/mockData'
import { getStatusColor, formatDate } from '@/utils'
import { Shipment, TrackingEvent } from '@/types'

const timelineIcons: Record<string, React.ReactNode> = {
  'Shipment Created': <Package size={14} />,
  'Picked Up': <Package size={14} />,
  'Reached Hub': <MapPin size={14} />,
  'In Transit': <Truck size={14} />,
  'Out for Delivery': <Truck size={14} />,
  'Delivered': <CheckCircle size={14} />,
}

export default function Tracking() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('awb') || '')
  const [shipment, setShipment] = useState<Shipment | null>(null)
  const [events, setEvents] = useState<TrackingEvent[]>([])
  const [notFound, setNotFound] = useState(false)

  const doSearch = (q: string) => {
    if (!q.trim()) return
    const found = mockShipments.find(s => s.awbNumber.toLowerCase() === q.toLowerCase())
    if (found) {
      setShipment(found)
      setEvents(found.awbNumber === 'TRK4587962' ? mockTrackingEvents : [
        { _id: 'e1', shipmentId: found._id, awbNumber: found.awbNumber, status: 'Shipment Created', location: found.origin + ' Hub', description: 'Shipment booked and AWB generated', timestamp: found.createdAt },
        { _id: 'e2', shipmentId: found._id, awbNumber: found.awbNumber, status: 'Picked Up', location: found.origin + ' Hub', description: 'Package picked up from sender', timestamp: new Date(new Date(found.createdAt).getTime() + 86400000).toISOString() },
      ])
      setNotFound(false)
    } else {
      setShipment(null)
      setEvents([])
      setNotFound(true)
    }
  }

  useEffect(() => {
    if (query) doSearch(query)
  }, [])

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Search */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-800 mb-4">Track Shipment</h2>
        <div className="flex gap-3">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && doSearch(query)}
            placeholder="Enter AWB number (e.g. TRK4587962)"
            className="input-field flex-1"
          />
          <button onClick={() => doSearch(query)} className="btn-primary px-6">
            <Search size={16} />
            Track
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2">Try: TRK4587962, TRK4587963, TRK4587964</p>
      </div>

      {notFound && (
        <div className="card p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-3">
            <Search size={20} className="text-trackon-red" />
          </div>
          <p className="font-medium text-gray-700">Shipment not found</p>
          <p className="text-sm text-gray-400 mt-1">No shipment found with AWB: {query}</p>
        </div>
      )}

      {shipment && (
        <>
          {/* Shipment Details */}
          <div className="card p-5">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-800 text-lg">{shipment.awbNumber}</h3>
                  <span className={`status-badge ${getStatusColor(shipment.status)}`}>{shipment.status}</span>
                </div>
                <p className="text-sm text-gray-500">{shipment.origin} → {shipment.destination}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Last Updated</p>
                <p className="text-sm font-medium text-gray-700">{formatDate(shipment.updatedAt, true)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-400 mb-1">Sender</p>
                <p className="text-sm font-medium text-gray-800">{shipment.senderName}</p>
                <p className="text-xs text-gray-500">{shipment.senderPhone}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Receiver</p>
                <p className="text-sm font-medium text-gray-800">{shipment.receiverName}</p>
                <p className="text-xs text-gray-500">{shipment.receiverPhone}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Package</p>
                <p className="text-sm font-medium text-gray-800">{shipment.packageType}</p>
                <p className="text-xs text-gray-500">{shipment.weight} kg</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Assigned Staff</p>
                <p className="text-sm font-medium text-gray-800">{shipment.assignedStaff || '—'}</p>
              </div>
            </div>
          </div>

          {/* Update Status */}
          <div className="card p-5">
            <h3 className="font-semibold text-gray-800 mb-3">Update Status</h3>
            <div className="flex gap-3">
              <select className="input-field flex-1" defaultValue={shipment.status}>
                {['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery', 'Returned'].map(s => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <input className="input-field flex-1" placeholder="Location (e.g. Mumbai Hub)" />
              <button onClick={() => alert('Status updated! (Demo mode)')} className="btn-orange">
                Update
              </button>
            </div>
          </div>

          {/* Timeline */}
          <div className="card p-5">
            <h3 className="font-semibold text-gray-800 mb-4">Shipment Timeline</h3>
            <div className="space-y-0">
              {events.map((event, i) => (
                <div key={event._id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      i === events.length - 1 ? 'bg-trackon-red text-white' : 'bg-green-100 text-green-600'
                    }`}>
                      {timelineIcons[event.status] || <Clock size={14} />}
                    </div>
                    {i < events.length - 1 && <div className="w-0.5 h-8 bg-gray-200 my-1" />}
                  </div>
                  <div className="pb-6">
                    <p className="font-medium text-gray-800 text-sm">{event.status}</p>
                    <p className="text-xs text-gray-500">{event.location} · {formatDate(event.timestamp, true)}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
