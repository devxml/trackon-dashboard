import 'dotenv/config'
import dns from 'dns'   
dns.setServers(['8.8.4.4', '8.8.8.8'])
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

import authRoutes from './routes/auth.js'
import shipmentRoutes from './routes/shipments.js'
import customerRoutes from './routes/customers.js'
import userRoutes from './routes/users.js'
import reportRoutes from './routes/reports.js'
import { errorHandler } from './middleware/index.js'

const app = express()
const PORT = process.env.PORT || 5000

// Security
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300, message: 'Too many requests' }))

// Body parsing
app.use(express.json({ limit: '10mb' }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/shipments', shipmentRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/users', userRoutes)
app.use('/api/reports', reportRoutes)

// Health check
app.get('/api/health', (_, res) => res.json({ status: 'ok', time: new Date().toISOString() }))

// Error handler
app.use(errorHandler)

// Connect DB & start
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/trackon')
  .then(() => {
    console.log('✅ MongoDB connected')
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
  })
  .catch(err => { console.error('❌ DB connection failed:', err); process.exit(1) })
