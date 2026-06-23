import { Shipment, Customer, DashboardStats, TrackingEvent } from '@/types'

const destinations = ['Delhi', 'Mumbai', 'Jaipur', 'Bangalore', 'Kolkata', 'Chennai', 'Pune', 'Hyderabad', 'Ahmedabad', 'Lucknow']
const origins = ['Delhi', 'Mumbai', 'Jaipur', 'Bangalore', 'Kolkata', 'Chennai', 'Pune', 'Hyderabad']
const statuses: Shipment['status'][] = ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery', 'Returned']
const names = ['Rahul Sharma', 'Priya Verma', 'Amit Kumar', 'Neha Singh', 'Vikram Patel', 'Sunita Gupta', 'Rajesh Yadav', 'Kavya Nair', 'Arjun Mehta', 'Deepa Joshi', 'Sanjay Tiwari', 'Meera Reddy', 'Nikhil Das', 'Anjali Pandey', 'Karan Malhotra']
const packageTypes = ['Document', 'Small Parcel', 'Medium Parcel', 'Large Parcel', 'Fragile', 'Perishable']

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _statuses = statuses

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomPhone() {
  return `${Math.floor(6000000000 + Math.random() * 3999999999)}`
}

function randomDate(daysAgo = 30) {
  const d = new Date()
  d.setDate(d.getDate() - Math.floor(Math.random() * daysAgo))
  return d.toISOString()
}

export const mockShipments: Shipment[] = Array.from({ length: 523 }, (_, i) => ({
  _id: `ship_${i + 1}`,
  awbNumber: `TRK${4587962 + i}`,
  senderName: randomFrom(names),
  senderPhone: randomPhone(),
  receiverName: randomFrom(names),
  receiverPhone: randomPhone(),
  origin: randomFrom(origins),
  destination: randomFrom(destinations),
  packageType: randomFrom(packageTypes),
  weight: parseFloat((0.2 + Math.random() * 20).toFixed(1)),
  status: i < 302 ? 'Delivered' : i < 478 ? 'In Transit' : 'Booked',
  assignedStaff: randomFrom(names),
  createdAt: randomDate(60),
  updatedAt: randomDate(5),
}))

const fixedShipments = [
  { awbNumber: 'TRK4587962', senderName: 'Rahul Sharma', receiverName: 'Rahul Sharma', destination: 'Delhi', status: 'Delivered' as const, senderPhone: '9876543210', receiverPhone: '9876543210' },
  { awbNumber: 'TRK4587963', senderName: 'Priya Verma', receiverName: 'Priya Verma', destination: 'Mumbai', status: 'In Transit' as const, senderPhone: '8765432109', receiverPhone: '8765432109' },
  { awbNumber: 'TRK4587964', senderName: 'Amit Kumar', receiverName: 'Amit Kumar', destination: 'Jaipur', status: 'Booked' as const, senderPhone: '7654321098', receiverPhone: '7654321098' },
  { awbNumber: 'TRK4587965', senderName: 'Neha Singh', receiverName: 'Neha Singh', destination: 'Bangalore', status: 'Delivered' as const, senderPhone: '6543210987', receiverPhone: '6543210987' },
  { awbNumber: 'TRK4587966', senderName: 'Vikram Patel', receiverName: 'Vikram Patel', destination: 'Kolkata', status: 'In Transit' as const, senderPhone: '9543210876', receiverPhone: '9543210876' },
]

fixedShipments.forEach((fix, i) => {
  Object.assign(mockShipments[i], fix)
})

export const mockCustomers: Customer[] = Array.from({ length: 120 }, (_, i) => ({
  _id: `cust_${i + 1}`,
  name: randomFrom(names),
  mobile: randomPhone(),
  email: `user${i + 1}@example.com`,
  address: `${Math.floor(Math.random() * 999) + 1}, ${randomFrom(destinations)}`,
  totalShipments: Math.floor(Math.random() * 30) + 1,
  createdAt: randomDate(365),
}))

export const mockDashboardStats: DashboardStats = {
  totalShipments: 523,
  inTransit: 176,
  delivered: 302,
  pending: 45,
  totalShipmentsChange: 12,
  inTransitChange: 8,
  deliveredChange: 15,
  pendingChange: -5,
  avgDeliveryTime: '0h 52m',
  successRate: 98.2,
  avgDeliveryTimeChange: -15,
  successRateChange: 2.1,
}

export const mockTrackingEvents: TrackingEvent[] = [
  { _id: 'te1', shipmentId: 'ship_1', awbNumber: 'TRK4587962', status: 'Shipment Created', location: 'Delhi Hub', description: 'Shipment booked and AWB generated', timestamp: new Date(Date.now() - 5 * 86400000).toISOString() },
  { _id: 'te2', shipmentId: 'ship_1', awbNumber: 'TRK4587962', status: 'Picked Up', location: 'Delhi Hub', description: 'Package picked up from sender', timestamp: new Date(Date.now() - 4 * 86400000).toISOString() },
  { _id: 'te3', shipmentId: 'ship_1', awbNumber: 'TRK4587962', status: 'Reached Hub', location: 'Delhi Processing Center', description: 'Shipment arrived at processing center', timestamp: new Date(Date.now() - 3 * 86400000).toISOString() },
  { _id: 'te4', shipmentId: 'ship_1', awbNumber: 'TRK4587962', status: 'In Transit', location: 'Delhi → Mumbai', description: 'Shipment dispatched from origin hub', timestamp: new Date(Date.now() - 2 * 86400000).toISOString() },
  { _id: 'te5', shipmentId: 'ship_1', awbNumber: 'TRK4587962', status: 'Out for Delivery', location: 'Mumbai', description: 'Shipment out for delivery', timestamp: new Date(Date.now() - 86400000).toISOString() },
  { _id: 'te6', shipmentId: 'ship_1', awbNumber: 'TRK4587962', status: 'Delivered', location: 'Mumbai', description: 'Package delivered successfully', timestamp: new Date(Date.now() - 43200000).toISOString() },
]

export const mockUsers = [
  { _id: 'u1', name: 'Admin User', email: 'admin@trackon.in', role: 'admin' as const, isActive: true, createdAt: new Date(Date.now() - 365 * 86400000).toISOString() },
  { _id: 'u2', name: 'Ravi Operator', email: 'ravi@trackon.in', role: 'operator' as const, isActive: true, createdAt: new Date(Date.now() - 200 * 86400000).toISOString() },
  { _id: 'u3', name: 'Suresh Delivery', email: 'suresh@trackon.in', role: 'delivery_staff' as const, isActive: true, createdAt: new Date(Date.now() - 100 * 86400000).toISOString() },
  { _id: 'u4', name: 'Priya Manager', email: 'priya@trackon.in', role: 'operator' as const, isActive: false, createdAt: new Date(Date.now() - 50 * 86400000).toISOString() },
]
