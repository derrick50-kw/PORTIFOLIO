import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { subscribersAPI } from '../../services/api'
import { SITE_CONFIG, getWhatsAppLink } from '../../constants/siteConfig'
import './Footer.css'

function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [subscribeMessage, setSubscribeMessage] = useState('')
  const [subscribeError, setSubscribeError] = useState('')

  const socialLinks = [
    { icon: FiGithub, url: SITE_CONFIG.socialLinks.github, label: 'GitHub' },
    { icon: FiLinkedin, url: SITE_CONFIG.socialLinks.linkedin, label: 'LinkedIn' },
    { icon: FiTwitter, url: SITE_CONFIG.socialLinks.twitter, label: 'Twitter' },
    { icon: FiInstagram, url: SITE_CONFIG.socialLinks.instagram, label: 'Instagram' },
    { icon: FiMail, url: `mailto:${SITE_CONFIG.email}`, label: 'Email' },
    { icon: FaWhatsapp, url: getWhatsAppLink(), label: 'WhatsApp' }
  ]

  const handleSubscribe = async (e) => {
    e.preventDefault()
    setSubscribeMessage('')
    setSubscribeError('')

    if (!email.trim()) {
      setSubscribeError('Please enter a valid email')
      return
    }

    try {
      setSubmitting(true)
      await subscribersAPI.subscribe(email.trim())
      setSubscribeMessage('Subscribed successfully!')
      setEmail('')
    } catch (err) {
      setSubscribeError(err.response?.data?.message || 'Failed to subscribe')
    } finally {
      setSubmitting(false)
    }
  }

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/contact', label: t('nav.contact') }
  ]

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="neon-text">KD</span>
            </Link>
            <p className="footer-tagline">
              Building Africa's Digital Future
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4>Contact</h4>
            <ul>
              <li>
                <span>📍</span> Kigali, Rwanda
              </li>
              <li>
                <span>📧</span> {SITE_CONFIG.email}
              </li>
              <li>
                <span>📱</span> {SITE_CONFIG.phoneDisplay}
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h4>{t('newsletter.title')}</h4>
            <p>{t('newsletter.subtitle')}</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder={t('newsletter.placeholder')}
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {t('newsletter.subscribe')}
              </button>
            </form>
            {subscribeMessage && <p className="newsletter-feedback success">{subscribeMessage}</p>}
            {subscribeError && <p className="newsletter-feedback error">{subscribeError}</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Kwizera Derrick. {t('footer.rights')}</p>
          <p className="made-with">
            {t('footer.madeWith')} <span className="neon-text">❤</span> {t('footer.message')}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
