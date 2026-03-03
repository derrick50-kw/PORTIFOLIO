import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { SITE_CONFIG, getWhatsAppLink } from '../../constants/siteConfig'
import './ContactCTA.css'

function ContactCTA() {
  const { t } = useLanguage()

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: SITE_CONFIG.email },
    { icon: FiPhone, label: 'Phone', value: SITE_CONFIG.phoneDisplay },
    { icon: FiMapPin, label: 'Location', value: SITE_CONFIG.location }
  ]

  return (
    <section className="contact-cta section">
      <div className="container">
        <motion.div
          className="contact-cta-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="cta-text">
            <h2 className="display-text gold-text">{t('contact.title')}</h2>
            <p>{t('contact.subtitle')}</p>
          </div>

          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary">
              <FiSend />
              {t('hero.contactMe')}
            </Link>
            <a 
              href={getWhatsAppLink()} 
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
              {t('contact.whatsapp')}
            </a>
          </div>

          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="contact-info-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="info-icon">
                  <info.icon />
                </div>
                <div className="info-text">
                  <span className="info-label">{info.label}</span>
                  <span className="info-value">{info.value}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactCTA
