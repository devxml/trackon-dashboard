import { ShipmentStatus } from '@/types'

export function formatDate(dateStr: string, includeTime = false) {
  const d = new Date(dateStr)
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }
  if (includeTime) { opts.hour = '2-digit'; opts.minute = '2-digit' }
  return d.toLocaleDateString('en-IN', opts)
}

export function getStatusColor(status: ShipmentStatus) {
  switch (status) {
    case 'Delivered': return 'bg-green-100 text-green-700'
    case 'In Transit': return 'bg-orange-100 text-trackon-orange'
    case 'Out for Delivery': return 'bg-blue-100 text-blue-700'
    case 'Booked': return 'bg-yellow-100 text-yellow-700'
    case 'Picked Up': return 'bg-purple-100 text-purple-700'
    case 'Failed Delivery': return 'bg-red-100 text-trackon-red'
    case 'Returned': return 'bg-gray-100 text-gray-600'
    default: return 'bg-gray-100 text-gray-600'
  }
}

export function exportToCSV<T extends Record<string, unknown>>(data: T[], filename: string) {
  if (!data.length) return
  const headers = Object.keys(data[0])
  const rows = data.map(row => headers.map(h => `"${row[h] ?? ''}"`).join(','))
  const csv = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}
