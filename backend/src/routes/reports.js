import { Router } from 'express'
import { Shipment } from '../models/index.js'
import { auth } from '../middleware/index.js'

const router = Router()

router.get('/dashboard', auth, async (req, res, next) => {
  try {
    const [total, inTransit, delivered, pending, failed] = await Promise.all([
      Shipment.countDocuments(),
      Shipment.countDocuments({ status: 'In Transit' }),
      Shipment.countDocuments({ status: 'Delivered' }),
      Shipment.countDocuments({ status: 'Booked' }),
      Shipment.countDocuments({ status: 'Failed Delivery' }),
    ])
    res.json({
      totalShipments: total, inTransit, delivered, pending, failed,
      totalShipmentsChange: 12, inTransitChange: 8, deliveredChange: 15, pendingChange: -5,
      avgDeliveryTime: '0h 52m', successRate: total > 0 ? +((delivered / total) * 100).toFixed(1) : 0,
      avgDeliveryTimeChange: -15, successRateChange: 2.1,
    })
  } catch (err) { next(err) }
})

router.get('/monthly', auth, async (req, res, next) => {
  try {
    const months = []
    for (let i = 5; i >= 0; i--) {
      const start = new Date(); start.setMonth(start.getMonth() - i); start.setDate(1); start.setHours(0,0,0,0)
      const end = new Date(start); end.setMonth(end.getMonth() + 1)
      const [shipments, delivered, failed] = await Promise.all([
        Shipment.countDocuments({ createdAt: { $gte: start, $lt: end } }),
        Shipment.countDocuments({ createdAt: { $gte: start, $lt: end }, status: 'Delivered' }),
        Shipment.countDocuments({ createdAt: { $gte: start, $lt: end }, status: 'Failed Delivery' }),
      ])
      months.push({ month: start.toLocaleString('en-IN', { month: 'short' }), shipments, delivered, failed })
    }
    res.json(months)
  } catch (err) { next(err) }
})

router.get('/by-city', auth, async (req, res, next) => {
  try {
    const data = await Shipment.aggregate([
      { $group: { _id: '$destination', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { city: '$_id', count: 1, _id: 0 } },
    ])
    res.json(data)
  } catch (err) { next(err) }
})

export default router
