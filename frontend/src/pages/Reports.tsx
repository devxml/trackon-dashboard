import { useState } from 'react'
import { Download, TrendingUp, Package, Clock, CheckCircle } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts'
import { mockDashboardStats } from '@/services/mockData'

const monthlyData = [
  { month: 'Jan', shipments: 320, delivered: 298, failed: 12 },
  { month: 'Feb', shipments: 285, delivered: 270, failed: 8 },
  { month: 'Mar', shipments: 410, delivered: 390, failed: 15 },
  { month: 'Apr', shipments: 380, delivered: 362, failed: 11 },
  { month: 'May', shipments: 460, delivered: 445, failed: 9 },
  { month: 'Jun', shipments: 523, delivered: 302, failed: 5 },
]

const cityData = [
  { city: 'Delhi', count: 98 },
  { city: 'Mumbai', count: 87 },
  { city: 'Bangalore', count: 74 },
  { city: 'Jaipur', count: 65 },
  { city: 'Kolkata', count: 58 },
  { city: 'Chennai', count: 52 },
  { city: 'Pune', count: 47 },
  { city: 'Hyderabad', count: 42 },
]

export default function Reports() {
  const [period, setPeriod] = useState('This Month')
  const stats = mockDashboardStats

  const summaryCards = [
    { label: 'Total Shipments', value: stats.totalShipments, icon: Package, color: 'text-trackon-orange', bg: 'bg-trackon-orange-light' },
    { label: 'Delivered', value: stats.delivered, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Success Rate', value: `${stats.successRate}%`, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Avg Delivery', value: stats.avgDeliveryTime, icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
  ]

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {['This Month', 'Last Month', 'Last 3 Months', 'This Year'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                period === p ? 'bg-trackon-red text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <button
          onClick={() => alert('Export would download a PDF report in production.')}
          className="btn-secondary text-sm"
        >
          <Download size={15} />
          Export Report
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center shrink-0`}>
              <Icon size={18} className={color} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{label}</p>
              <p className="text-xl font-bold text-gray-900">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Monthly trend */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Monthly Shipment Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="shipments" stroke="#F37021" strokeWidth={2} dot={{ r: 4 }} name="Total" />
              <Line type="monotone" dataKey="delivered" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} name="Delivered" />
              <Line type="monotone" dataKey="failed" stroke="#B51E23" strokeWidth={2} dot={{ r: 4 }} name="Failed" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* City breakdown */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Shipments by Destination</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={cityData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="city" type="category" tick={{ fontSize: 11 }} width={70} />
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Bar dataKey="count" fill="#F37021" radius={[0, 4, 4, 0]} name="Shipments" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly table */}
      <div className="card p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Monthly Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {['Month', 'Total Shipments', 'Delivered', 'Failed', 'Success Rate'].map(h => (
                  <th key={h} className="table-header text-left px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {monthlyData.map(row => (
                <tr key={row.month} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{row.month} 2026</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{row.shipments}</td>
                  <td className="px-4 py-3 text-sm text-green-600 font-medium">{row.delivered}</td>
                  <td className="px-4 py-3 text-sm text-trackon-red">{row.failed}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">
                    {((row.delivered / row.shipments) * 100).toFixed(1)}%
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
