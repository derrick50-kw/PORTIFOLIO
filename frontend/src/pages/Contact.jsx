import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiLoader } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { messagesAPI } from '../services/api'
import { SITE_CONFIG, getWhatsAppLink } from '../constants/siteConfig'
import './Contact.css'

function Contact() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      await messagesAPI.create(formData)
      setStatus({ type: 'success', message: t('contact.success') })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setStatus({ type: 'error', message: error.response?.data?.message || 'Failed to send message' })
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: SITE_CONFIG.email },
    { icon: FiPhone, label: 'Phone', value: SITE_CONFIG.phoneDisplay },
    { icon: FiMapPin, label: 'Location', value: SITE_CONFIG.location }
  ]

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="display-text gold-text">{t('contact.title')}</h1>
            <p>{t('contact.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="contact-content section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <motion.div
              className="contact-form-wrapper"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <form className="contact-form card" onSubmit={handleSubmit}>
                <h2>{t('contact.title')}</h2>
                
                {status.message && (
                  <div className={`status-message ${status.type}`}>
                    <FiCheck /> {status.message}
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="name">{t('contact.name')}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">{t('contact.email')}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">{t('contact.subject')}</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="input"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">{t('contact.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    className="textarea"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? (
                    <>
                      <FiLoader className="spin" /> {t('contact.sending')}
                    </>
                  ) : (
                    <>
                      <FiSend /> {t('contact.send')}
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="contact-info-wrapper"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="contact-info card">
                <h3>Get In Touch</h3>
                
                <div className="info-list">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="info-item">
                      <div className="info-icon">
                        <info.icon />
                      </div>
                      <div className="info-details">
                        <span className="info-label">{info.label}</span>
                        <span className="info-value">{info.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="whatsapp-cta">
                  <a 
                    href={getWhatsAppLink()} 
                    className="btn btn-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp /> {t('contact.whatsapp')}
                  </a>
                </div>

                <div className="map-container">
                  <iframe
                    title="Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d159498.7609455844!2d29.95458326523436!3d-1.9402812999999948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca4258ed8e0e7%3A0x4c1c2c1c1c1c1c1c!2sKigali%2C%20Rwanda!5e0!3m2!1sen!2srw!4v1620000000000!5m2!1sen!2srw"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
