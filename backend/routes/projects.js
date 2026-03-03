import express from 'express'
import Project from '../models/Project.js'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

// Get all projects (public)
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 })
    res.json(projects)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Get single project (public)
router.get('/:slug', async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug })
    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }
    res.json(project)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Create project (admin)
router.post('/', auth, admin, async (req, res) => {
  try {
    const project = new Project(req.body)
    await project.save()
    res.status(201).json(project)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update project (admin)
router.put('/:id', auth, admin, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(project)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Delete project (admin)
router.delete('/:id', auth, admin, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id)
    res.json({ message: 'Project deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
