import express from 'express'
import Subscriber from '../models/Subscriber.js'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

router.get('/', auth, admin, async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 })
    res.json(subscribers)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', async (req, res) => {
  try {
    const existing = await Subscriber.findOne({ email: req.body.email })
    if (existing) {
      return res.status(400).json({ message: 'Already subscribed' })
    }
    const subscriber = new Subscriber(req.body)
    await subscriber.save()
    res.status(201).json(subscriber)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.delete('/:id', auth, admin, async (req, res) => {
  try {
    await Subscriber.findByIdAndDelete(req.params.id)
    res.json({ message: 'Unsubscribed' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
