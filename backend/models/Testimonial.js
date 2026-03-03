import mongoose from 'mongoose'

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: String,
  company: String,
  content: { type: String, required: true },
  avatar: String,
  featured: { type: Boolean, default: false }
}, { timestamps: true })

export default mongoose.model('Testimonial', testimonialSchema)
