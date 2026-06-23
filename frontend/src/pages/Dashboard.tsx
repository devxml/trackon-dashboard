import { Package, Truck, CheckCircle, Clock } from 'lucide-react'
import StatCard from '@/components/dashboard/StatCard'
import ShipmentOverview from '@/components/dashboard/ShipmentOverview'
import QuickActions from '@/components/dashboard/QuickActions'
import PerformanceSummary from '@/components/dashboard/PerformanceSummary'
import RecentShipments from '@/components/dashboard/RecentShipments'
import SearchShipments from '@/components/dashboard/SearchShipments'
import { mockDashboardStats, mockShipments } from '@/services/mockData'

export default function Dashboard() {
  const stats = mockDashboardStats
  const recent = mockShipments.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Shipments"
          value={stats.totalShipments}
          change={stats.totalShipmentsChange}
          icon={<Package size={22} className="text-trackon-orange" />}
          iconBg="bg-trackon-orange-light"
        />
        <StatCard
          title="In Transit"
          value={stats.inTransit}
          change={stats.inTransitChange}
          icon={<Truck size={22} className="text-trackon-orange" />}
          iconBg="bg-trackon-orange-light"
        />
        <StatCard
          title="Delivered"
          value={stats.delivered}
          change={stats.deliveredChange}
          icon={<CheckCircle size={22} className="text-green-600" />}
          iconBg="bg-green-50"
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          change={stats.pendingChange}
          icon={<Clock size={22} className="text-trackon-red" />}
          iconBg="bg-trackon-red-light"
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: recent + search */}
        <div className="xl:col-span-2 space-y-6">
          <RecentShipments shipments={recent} />
          <SearchShipments shipments={mockShipments} />
        </div>

        {/* Right: overview + actions + performance */}
        <div className="space-y-5">
          <ShipmentOverview stats={stats} />
          <QuickActions />
          <PerformanceSummary stats={stats} />
        </div>
      </div>
    </div>
  )
}
