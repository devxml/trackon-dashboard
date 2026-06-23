export type UserRole = 'admin' | 'operator' | 'delivery_staff'

export interface User {
  _id: string
  name: string
  email: string
  role: UserRole
  isActive: boolean
  createdAt: string
}

export type ShipmentStatus =
  | 'Booked'
  | 'Picked Up'
  | 'In Transit'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Failed Delivery'
  | 'Returned'

export interface Shipment {
  _id: string
  awbNumber: string
  senderName: string
  senderPhone: string
  receiverName: string
  receiverPhone: string
  origin: string
  destination: string
  packageType: string
  weight: number
  status: ShipmentStatus
  assignedStaff?: string
  createdAt: string
  updatedAt: string
}

export interface Customer {
  _id: string
  name: string
  mobile: string
  email: string
  address: string
  totalShipments: number
  createdAt: string
}

export interface TrackingEvent {
  _id: string
  shipmentId: string
  awbNumber: string
  status: string
  location: string
  description: string
  timestamp: string
}

export interface DashboardStats {
  totalShipments: number
  inTransit: number
  delivered: number
  pending: number
  totalShipmentsChange: number
  inTransitChange: number
  deliveredChange: number
  pendingChange: number
  avgDeliveryTime: string
  successRate: number
  avgDeliveryTimeChange: number
  successRateChange: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface AuthResponse {
  token: string
  user: User
}
