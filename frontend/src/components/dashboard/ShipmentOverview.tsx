import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { DashboardStats } from '@/types'
import { useState } from 'react'

interface Props { stats: DashboardStats }

export default function ShipmentOverview({ stats }: Props) {
  const [period, setPeriod] = useState('This Month')
  const data = [
    { name: 'Delivered', value: stats.delivered, color: '#22c55e' },
    { name: 'In Transit', value: stats.inTransit, color: '#F37021' },
    { name: 'Pending', value: stats.pending, color: '#B51E23' },
  ]

  return (
    <div className="card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800">Shipment Overview</h3>
        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-trackon-orange"
        >
          <option>This Month</option>
          <option>Last Month</option>
          <option>Last 3 Months</option>
        </select>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-[140px] h-[140px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={68}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number, name: string) => [v, name]}
                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-gray-800">{stats.totalShipments}</span>
            <span className="text-xs text-gray-400">Total</span>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          {data.map(item => (
            <div key={item.name} className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ background: item.color }} />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-gray-700">{item.name}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {item.value} ({((item.value / stats.totalShipments) * 100).toFixed(1)}%)
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
