import jwt from 'jsonwebtoken'
import { User } from '../models/index.js'

export const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) return res.status(401).json({ message: 'No token provided' })
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'trackon-secret')
    const user = await User.findById(decoded.id).select('-password')
    if (!user || !user.isActive) return res.status(401).json({ message: 'Unauthorized' })
    req.user = user
    next()
  } catch {
    res.status(401).json({ message: 'Invalid token' })
  }
}

export const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Insufficient permissions' })
  }
  next()
}

export const errorHandler = (err, req, res, next) => {
  console.error(err)
  if (err.code === 11000) return res.status(409).json({ message: 'Duplicate entry', field: Object.keys(err.keyValue)[0] })
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message })
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' })
}
