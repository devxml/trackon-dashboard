import { Router } from 'express'
import { Shipment, TrackingEvent } from '../models/index.js'
import { auth } from '../middleware/index.js'

const router = Router()

const generateAWB = () => `TRK${Date.now().toString().slice(-7)}${Math.floor(Math.random() * 100)}`

// GET all with search/filter/pagination
router.get('/', auth, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status, destination, search, sort = '-createdAt' } = req.query
    const filter = {}
    if (status) filter.status = status
    if (destination) filter.destination = destination
    if (search) filter.$or = [
      { awbNumber: { $regex: search, $options: 'i' } },
      { senderName: { $regex: search, $options: 'i' } },
      { receiverName: { $regex: search, $options: 'i' } },
    ]
    const [data, total] = await Promise.all([
      Shipment.find(filter).sort(sort).skip((+page - 1) * +limit).limit(+limit),
      Shipment.countDocuments(filter),
    ])
    res.json({ data, total, page: +page, limit: +limit, totalPages: Math.ceil(total / +limit) })
  } catch (err) { next(err) }
})

// GET by AWB
router.get('/search', auth, async (req, res, next) => {
  try {
    const shipment = await Shipment.findOne({ awbNumber: req.query.awb?.toUpperCase() })
    if (!shipment) return res.status(404).json({ message: 'Shipment not found' })
    const events = await TrackingEvent.find({ awbNumber: shipment.awbNumber }).sort('timestamp')
    res.json({ shipment, events })
  } catch (err) { next(err) }
})

// GET dashboard stats
router.get('/dashboard-stats', auth, async (req, res, next) => {
  try {
    const [total, inTransit, delivered, pending] = await Promise.all([
      Shipment.countDocuments(),
      Shipment.countDocuments({ status: 'In Transit' }),
      Shipment.countDocuments({ status: 'Delivered' }),
      Shipment.countDocuments({ status: 'Booked' }),
    ])
    res.json({
      totalShipments: total, inTransit, delivered, pending,
      totalShipmentsChange: 12, inTransitChange: 8, deliveredChange: 15, pendingChange: -5,
      avgDeliveryTime: '0h 52m', successRate: 98.2, avgDeliveryTimeChange: -15, successRateChange: 2.1,
    })
  } catch (err) { next(err) }
})

// POST create
router.post('/', auth, async (req, res, next) => {
  try {
    const shipment = await Shipment.create({ ...req.body, awbNumber: generateAWB() })
    await TrackingEvent.create({
      shipmentId: shipment._id, awbNumber: shipment.awbNumber,
      status: 'Shipment Created', location: shipment.origin + ' Hub',
      description: 'Shipment booked and AWB generated',
    })
    res.status(201).json(shipment)
  } catch (err) { next(err) }
})

// PUT update
router.put('/:id', auth, async (req, res, next) => {
  try {
    const shipment = await Shipment.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!shipment) return res.status(404).json({ message: 'Not found' })
    if (req.body.status) {
      await TrackingEvent.create({
        shipmentId: shipment._id, awbNumber: shipment.awbNumber,
        status: req.body.status, location: req.body.location || shipment.destination,
        description: req.body.description || `Status updated to ${req.body.status}`,
      })
    }
    res.json(shipment)
  } catch (err) { next(err) }
})

// DELETE
router.delete('/:id', auth, async (req, res, next) => {
  try {
    await Shipment.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch (err) { next(err) }
})

export default router
