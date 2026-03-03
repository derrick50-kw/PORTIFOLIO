import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  longDescription: {
    type: String
  },
  category: { 
    type: String, 
    enum: ['AI', 'Education', 'E-Commerce', 'Media', 'Healthcare', 'Web App', 'Mobile', 'Other'], 
    default: 'Other' 
  },
  technologies: [{
    type: String
  }],
  images: [{
    url: String,
    publicId: String,
    caption: String,
    isPrimary: { type: Boolean, default: false }
  }],
  videoUrl: String,
  liveUrl: String,
  githubUrl: String,
  caseStudy: String,
  challenge: String,
  solution: String,
  results: String,
  clientName: String,
  completionDate: Date,
  featured: { 
    type: Boolean, 
    default: false 
  },
  views: { 
    type: Number, 
    default: 0 
  },
  likes: { 
    type: Number, 
    default: 0 
  },
  tags: [String],
  metaTitle: String,
  metaDescription: String,
  published: { 
    type: Boolean, 
    default: true 
  },
  order: { 
    type: Number, 
    default: 0 
  }
}, { timestamps: true })

// Index for faster queries
projectSchema.index({ category: 1, published: 1 })
projectSchema.index({ featured: 1, published: 1 })
projectSchema.index({ tags: 1 })

// Virtual for primary image
projectSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary)
  return primary ? primary.url : (this.images[0]?.url || '')
})

projectSchema.set('toJSON', { virtuals: true })
projectSchema.set('toObject', { virtuals: true })

export default mongoose.model('Project', projectSchema)
