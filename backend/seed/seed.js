import dns from 'dns'
dns.setServers(['8.8.4.4', '8.8.8.8'])
import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/trackon'

// ── Inline schemas (avoids import path issues when running standalone) ──────
const userSchema = new mongoose.Schema({
  name: String, email: { type: String, unique: true }, password: String,
  role: { type: String, enum: ['admin', 'operator', 'delivery_staff'], default: 'operator' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true })

const shipmentSchema = new mongoose.Schema({
  awbNumber: { type: String, unique: true }, senderName: String, senderPhone: String,
  receiverName: String, receiverPhone: String, origin: String, destination: String,
  packageType: String, weight: Number,
  status: { type: String, default: 'Booked' },
  assignedStaff: String,
}, { timestamps: true })

const customerSchema = new mongoose.Schema({
  name: String, mobile: String, email: String, address: String, totalShipments: Number,
}, { timestamps: true })

const trackingSchema = new mongoose.Schema({
  shipmentId: mongoose.Schema.Types.ObjectId, awbNumber: String,
  status: String, location: String, description: String, timestamp: Date,
}, { timestamps: true })

const User = mongoose.model('User', userSchema)
const Shipment = mongoose.model('Shipment', shipmentSchema)
const Customer = mongoose.model('Customer', customerSchema)
const TrackingEvent = mongoose.model('TrackingEvent', trackingSchema)

// ── Data generators ──────────────────────────────────────────────────────────
const cities = ['Delhi', 'Mumbai', 'Jaipur', 'Bangalore', 'Kolkata', 'Chennai', 'Pune', 'Hyderabad', 'Ahmedabad', 'Lucknow']
const names = ['Rahul Sharma', 'Priya Verma', 'Amit Kumar', 'Neha Singh', 'Vikram Patel', 'Sunita Gupta', 'Rajesh Yadav', 'Kavya Nair', 'Arjun Mehta', 'Deepa Joshi', 'Sanjay Tiwari', 'Meera Reddy', 'Nikhil Das', 'Anjali Pandey', 'Karan Malhotra']
const pkgTypes = ['Document', 'Small Parcel', 'Medium Parcel', 'Large Parcel', 'Fragile', 'Perishable']
const statuses = ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery', 'Returned']

const pick = arr => arr[Math.floor(Math.random() * arr.length)]
const phone = () => `${Math.floor(6000000000 + Math.random() * 3999999999)}`
const daysAgo = d => new Date(Date.now() - Math.floor(Math.random() * d) * 86400000)

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB')

  // Clear
  await Promise.all([User.deleteMany(), Shipment.deleteMany(), Customer.deleteMany(), TrackingEvent.deleteMany()])
  console.log('Cleared existing data')

  // Users
  const hashedPw = await bcrypt.hash('admin123', 10)
  await User.insertMany([
    { name: 'Admin User', email: 'admin@trackon.in', password: hashedPw, role: 'admin' },
    { name: 'Ravi Operator', email: 'ravi@trackon.in', password: hashedPw, role: 'operator' },
    { name: 'Suresh Kumar', email: 'suresh@trackon.in', password: hashedPw, role: 'delivery_staff' },
    { name: 'Priya Manager', email: 'priya@trackon.in', password: hashedPw, role: 'operator', isActive: false },
  ])
  console.log('✅ Users seeded (4)')

  // Customers
  const customers = Array.from({ length: 120 }, (_, i) => ({
    name: pick(names),
    mobile: phone(),
    email: `user${i + 1}@example.com`,
    address: `${Math.floor(Math.random() * 999) + 1}, ${pick(cities)}`,
    totalShipments: Math.floor(Math.random() * 30) + 1,
    createdAt: daysAgo(365),
  }))
  await Customer.insertMany(customers)
  console.log('✅ Customers seeded (120)')

  // Shipments
  const shipmentDocs = Array.from({ length: 523 }, (_, i) => ({
    awbNumber: `TRK${4587962 + i}`,
    senderName: pick(names),
    senderPhone: phone(),
    receiverName: pick(names),
    receiverPhone: phone(),
    origin: pick(cities),
    destination: pick(cities),
    packageType: pick(pkgTypes),
    weight: parseFloat((0.2 + Math.random() * 20).toFixed(1)),
    status: i < 302 ? 'Delivered' : i < 478 ? 'In Transit' : pick(statuses),
    assignedStaff: pick(names),
    createdAt: daysAgo(60),
    updatedAt: daysAgo(5),
  }))
  const inserted = await Shipment.insertMany(shipmentDocs)
  console.log(`✅ Shipments seeded (${inserted.length})`)

  // Tracking events for first shipment
  const first = inserted[0]
  const now = Date.now()
  await TrackingEvent.insertMany([
    { shipmentId: first._id, awbNumber: first.awbNumber, status: 'Shipment Created', location: first.origin + ' Hub', description: 'Shipment booked and AWB generated', timestamp: new Date(now - 5 * 86400000) },
    { shipmentId: first._id, awbNumber: first.awbNumber, status: 'Picked Up', location: first.origin + ' Hub', description: 'Package picked up from sender', timestamp: new Date(now - 4 * 86400000) },
    { shipmentId: first._id, awbNumber: first.awbNumber, status: 'Reached Hub', location: first.origin + ' Processing Center', description: 'Shipment arrived at processing center', timestamp: new Date(now - 3 * 86400000) },
    { shipmentId: first._id, awbNumber: first.awbNumber, status: 'In Transit', location: `${first.origin} → ${first.destination}`, description: 'Shipment dispatched from origin hub', timestamp: new Date(now - 2 * 86400000) },
    { shipmentId: first._id, awbNumber: first.awbNumber, status: 'Out for Delivery', location: first.destination, description: 'Shipment out for delivery', timestamp: new Date(now - 86400000) },
    { shipmentId: first._id, awbNumber: first.awbNumber, status: 'Delivered', location: first.destination, description: 'Package delivered successfully', timestamp: new Date(now - 43200000) },
  ])
  console.log('✅ Tracking events seeded')

  await mongoose.disconnect()
  console.log('\n🎉 Seed complete!')
  console.log('Login: admin@trackon.in / admin123')
}

seed().catch(err => { console.error(err); process.exit(1) })
