import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { FiArrowRight, FiAward, FiTarget, FiEye } from 'react-icons/fi'
import profileImage from '../../assets/profile.png'
import './AboutPreview.css'

function AboutPreview() {
  const { t } = useLanguage()

  const stats = [
    { icon: FiAward, value: '16', label: 'Years Old' },
    { value: 'L3', label: 'Software Dev' },
    { value: '5+', label: 'Projects Built' }
  ]

  return (
    <section className="about-preview section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="display-text gold-text">{t('about.title')}</h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="image-frame">
              <div className="image-placeholder">
                <img src={profileImage} alt="Derrick profile" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="bio">{t('about.bio')}</p>
            <p className="story">{t('about.story')}</p>

            <div className="mission-vision">
              <div className="mv-item">
                <FiTarget className="mv-icon" />
                <div>
                  <h4>Mission</h4>
                  <p>{t('about.mission')}</p>
                </div>
              </div>
              <div className="mv-item">
                <FiEye className="mv-icon" />
                <div>
                  <h4>Vision</h4>
                  <p>{t('about.vision')}</p>
                </div>
              </div>
            </div>

            <Link to="/about" className="btn btn-primary">
              {t('common.readMore')}
              <FiArrowRight />
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              {stat.icon && <stat.icon className="stat-icon" />}
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default AboutPreview
