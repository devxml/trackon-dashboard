import { Router } from 'express'
import { Customer } from '../models/index.js'
import { auth } from '../middleware/index.js'

const router = Router()

router.get('/', auth, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query
    const filter = {}
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { mobile: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ]
    const [data, total] = await Promise.all([
      Customer.find(filter).sort('-createdAt').skip((+page - 1) * +limit).limit(+limit),
      Customer.countDocuments(filter),
    ])
    res.json({ data, total, page: +page, limit: +limit, totalPages: Math.ceil(total / +limit) })
  } catch (err) { next(err) }
})

router.post('/', auth, async (req, res, next) => {
  try {
    const customer = await Customer.create(req.body)
    res.status(201).json(customer)
  } catch (err) { next(err) }
})

router.put('/:id', auth, async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!customer) return res.status(404).json({ message: 'Not found' })
    res.json(customer)
  } catch (err) { next(err) }
})

router.delete('/:id', auth, async (req, res, next) => {
  try {
    await Customer.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch (err) { next(err) }
})

export default router
