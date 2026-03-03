import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  comment: { type: String, required: true },
  approved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
})

const blogPostSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true 
  },
  excerpt: { 
    type: String, 
    required: true 
  },
  content: { 
    type: String, 
    required: true 
  },
  coverImage: {
    url: String,
    publicId: String
  },
  category: { 
    type: String, 
    required: true 
  },
  tags: [String],
  author: { 
    type: String, 
    default: 'Kwizera Derrick' 
  },
  readTime: Number,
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
  comments: [commentSchema],
  metaTitle: String,
  metaDescription: String,
  published: { 
    type: Boolean, 
    default: true 
  },
  publishedAt: Date
}, { timestamps: true })

// Index for faster queries
blogPostSchema.index({ category: 1, published: 1 })
blogPostSchema.index({ tags: 1, published: 1 })
blogPostSchema.index({ featured: 1, published: 1 })
blogPostSchema.index({ publishedAt: -1 })

// Calculate read time before saving
blogPostSchema.pre('save', function(next) {
  if (this.content) {
    const wordsPerMinute = 200
    const wordCount = this.content.split(/\s+/).length
    this.readTime = Math.ceil(wordCount / wordsPerMinute)
  }
  next()
})

export default mongoose.model('BlogPost', blogPostSchema)
