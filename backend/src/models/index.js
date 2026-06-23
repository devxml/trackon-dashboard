import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

// ---- User ----
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  role: { type: String, enum: ['admin', 'operator', 'delivery_staff'], default: 'operator' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true })

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.comparePassword = function(pw) {
  return bcrypt.compare(pw, this.password)
}

userSchema.methods.toJSON = function() {
  const obj = this.toObject()
  delete obj.password
  return obj
}

export const User = mongoose.model('User', userSchema)

// ---- Shipment ----
const shipmentSchema = new mongoose.Schema({
  awbNumber: { type: String, required: true, unique: true, index: true, uppercase: true },
  senderName: { type: String, required: true },
  senderPhone: { type: String, required: true },
  receiverName: { type: String, required: true },
  receiverPhone: { type: String, required: true },
  origin: { type: String, required: true },
  destination: { type: String, required: true },
  packageType: { type: String, required: true },
  weight: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery', 'Returned'],
    default: 'Booked',
    index: true,
  },
  assignedStaff: String,
}, { timestamps: true })

shipmentSchema.index({ createdAt: -1 })
shipmentSchema.index({ destination: 1 })

export const Shipment = mongoose.model('Shipment', shipmentSchema)

// ---- Customer ----
const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true, index: true },
  email: { type: String },
  address: { type: String },
  totalShipments: { type: Number, default: 0 },
}, { timestamps: true })

export const Customer = mongoose.model('Customer', customerSchema)

// ---- TrackingEvent ----
const trackingEventSchema = new mongoose.Schema({
  shipmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shipment', required: true },
  awbNumber: { type: String, required: true, index: true },
  status: { type: String, required: true },
  location: String,
  description: String,
  timestamp: { type: Date, default: Date.now },
}, { timestamps: true })

export const TrackingEvent = mongoose.model('TrackingEvent', trackingEventSchema)
