import { Clock, TrendingUp, CheckCircle } from 'lucide-react'
import { DashboardStats } from '@/types'
import { useState } from 'react'

interface Props { stats: DashboardStats }

export default function PerformanceSummary({ stats }: Props) {
  const [period, setPeriod] = useState('This Month')

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800">Performance Summary</h3>
        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-trackon-orange"
        >
          <option>This Month</option>
          <option>Last Month</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Avg. Delivery Time</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold text-gray-900">{stats.avgDeliveryTime}</p>
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
              <Clock size={16} className="text-trackon-orange" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs text-green-600 font-medium">{stats.avgDeliveryTimeChange}% faster</span>
            <CheckCircle size={12} className="text-green-500" />
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-1">Success Rate</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold text-gray-900">{stats.successRate}%</p>
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <TrendingUp size={16} className="text-green-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs text-green-600 font-medium">+{stats.successRateChange}% increase</span>
            <CheckCircle size={12} className="text-green-500" />
          </div>
        </div>
      </div>
    </div>
  )
}
