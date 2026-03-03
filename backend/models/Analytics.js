import mongoose from 'mongoose'

const analyticsSchema = new mongoose.Schema({
  page: String,
  views: { type: Number, default: 1 },
  date: { type: Date, default: Date.now },
  device: String,
  country: String
})

export default mongoose.model('Analytics', analyticsSchema)
