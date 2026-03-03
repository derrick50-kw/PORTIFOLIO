import express from 'express'
import Analytics from '../models/Analytics.js'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

router.post('/track', async (req, res) => {
  try {
    const analytics = new Analytics(req.body)
    await analytics.save()
    res.status(201).json(analytics)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/', auth, admin, async (req, res) => {
  try {
    const totalViews = await Analytics.countDocuments()
    const pageViews = await Analytics.aggregate([
      { $group: { _id: '$page', views: { $sum: '$views' } } }
    ])
    res.json({ totalViews, pageViews })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
