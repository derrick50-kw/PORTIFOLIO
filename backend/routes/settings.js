import express from 'express'
import Settings from '../models/Settings.js'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

// Get public settings
router.get('/public', async (req, res) => {
  try {
    let settings = await Settings.findOne()
    if (!settings) {
      settings = new Settings()
      await settings.save()
    }
    res.json(settings)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Get all settings (admin)
router.get('/', auth, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne()
    if (!settings) {
      settings = new Settings()
      await settings.save()
    }
    res.json(settings)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update settings (admin)
router.put('/', auth, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne()
    if (!settings) {
      settings = new Settings(req.body)
    } else {
      Object.assign(settings, req.body)
    }
    await settings.save()
    res.json(settings)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update social links (admin)
router.put('/social', auth, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne()
    if (!settings) {
      settings = new Settings({ socialLinks: req.body })
    } else {
      settings.socialLinks = req.body
    }
    await settings.save()
    res.json(settings)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update contact info (admin)
router.put('/contact', auth, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne()
    if (!settings) {
      settings = new Settings({ contactInfo: req.body })
    } else {
      settings.contactInfo = req.body
    }
    await settings.save()
    res.json(settings)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update SEO settings (admin)
router.put('/seo', auth, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne()
    if (!settings) {
      settings = new Settings({ seoSettings: req.body })
    } else {
      settings.seoSettings = req.body
    }
    await settings.save()
    res.json(settings)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
