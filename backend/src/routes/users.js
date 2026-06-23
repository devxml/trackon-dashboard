import { Router } from 'express'
import { User } from '../models/index.js'
import { auth, requireRole } from '../middleware/index.js'

const router = Router()

router.get('/', auth, requireRole('admin'), async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort('-createdAt')
    res.json(users)
  } catch (err) { next(err) }
})

router.post('/', auth, requireRole('admin'), async (req, res, next) => {
  try {
    const user = await User.create(req.body)
    res.status(201).json(user)
  } catch (err) { next(err) }
})

router.put('/:id', auth, requireRole('admin'), async (req, res, next) => {
  try {
    const { password, ...rest } = req.body
    const user = await User.findByIdAndUpdate(req.params.id, rest, { new: true }).select('-password')
    if (!user) return res.status(404).json({ message: 'Not found' })
    if (password) {
      user.password = password
      await user.save()
    }
    res.json(user)
  } catch (err) { next(err) }
})

router.patch('/:id/toggle', auth, requireRole('admin'), async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ message: 'Not found' })
    user.isActive = !user.isActive
    await user.save()
    res.json({ isActive: user.isActive })
  } catch (err) { next(err) }
})

export default router
