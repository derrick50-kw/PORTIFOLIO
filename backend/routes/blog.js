import express from 'express'
import BlogPost from '../models/BlogPost.js'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

router.get('/all', auth, admin, async (req, res) => {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 })
    res.json(posts)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/', async (req, res) => {
  try {
    const posts = await BlogPost.find({ published: true }).sort({ createdAt: -1 })
    res.json(posts)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug })
    if (!post) return res.status(404).json({ message: 'Post not found' })
    post.views += 1
    await post.save()
    res.json(post)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', auth, admin, async (req, res) => {
  try {
    const post = new BlogPost(req.body)
    await post.save()
    res.status(201).json(post)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/:id', auth, admin, async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(post)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.delete('/:id', auth, admin, async (req, res) => {
  try {
    await BlogPost.findByIdAndDelete(req.params.id)
    res.json({ message: 'Post deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
