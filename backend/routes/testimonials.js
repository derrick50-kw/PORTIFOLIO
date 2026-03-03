import express from 'express'
import Testimonial from '../models/Testimonial.js'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ featured: true })
    res.json(testimonials)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/all', auth, admin, async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 })
    res.json(testimonials)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', auth, admin, async (req, res) => {
  try {
    const testimonial = new Testimonial(req.body)
    await testimonial.save()
    res.status(201).json(testimonial)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/:id', auth, admin, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(testimonial)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.delete('/:id', auth, admin, async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id)
    res.json({ message: 'Testimonial deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
