import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/index.js'
import { auth } from '../middleware/index.js'

const router = Router()

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'trackon-secret', { expiresIn: '7d' })

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' })
    const user = await User.findOne({ email })
    if (!user || !await user.comparePassword(password)) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    if (!user.isActive) return res.status(403).json({ message: 'Account deactivated' })
    res.json({ token: signToken(user._id), user })
  } catch (err) { next(err) }
})

router.get('/me', auth, (req, res) => res.json(req.user))

export default router
