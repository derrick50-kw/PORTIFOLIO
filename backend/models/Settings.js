import mongoose from 'mongoose'

const settingsSchema = new mongoose.Schema({
  siteName: {
    type: String,
    default: 'Derrick Kwizera'
  },
  siteDescription: {
    type: String,
    default: 'Full-Stack Developer & UI/UX Designer'
  },
  siteKeywords: {
    type: [String],
    default: ['developer', 'portfolio', 'web designer', 'full stack']
  },
  logo: {
    type: String,
    default: '/profile.png'
  },
  favicon: {
    type: String,
    default: '/favicon.ico'
  },
  socialLinks: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
    instagram: { type: String, default: '' },
    dribbble: { type: String, default: '' },
    behance: { type: String, default: '' },
    medium: { type: String, default: '' },
    youtube: { type: String, default: '' }
  },
  contactInfo: {
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    mapCoordinates: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 }
    }
  },
  seoSettings: {
    googleAnalyticsId: { type: String, default: '' },
    googleSiteVerification: { type: String, default: '' },
    facebookPixelId: { type: String, default: '' }
  },
  emailSettings: {
    host: { type: String, default: '' },
    port: { type: Number, default: 587 },
    secure: { type: Boolean, default: false },
    auth: {
      user: { type: String, default: '' },
      pass: { type: String, default: '' }
    },
    fromEmail: { type: String, default: '' },
    fromName: { type: String, default: 'Portfolio Contact' }
  },
  maintenanceMode: {
    type: Boolean,
    default: false
  }
}, { timestamps: true })

export default mongoose.model('Settings', settingsSchema)
