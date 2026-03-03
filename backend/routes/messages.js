import express from 'express'
import Message from '../models/Message.js'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

router.get('/', auth, admin, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 })
    res.json(messages)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/:id', auth, admin, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id)
    res.json(message)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', async (req, res) => {
  try {
    const message = new Message(req.body)
    await message.save()
    res.status(201).json(message)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/:id/read', auth, admin, async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true })
    res.json(message)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.delete('/:id', auth, admin, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id)
    res.json({ message: 'Message deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
