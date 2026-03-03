import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { FiAward, FiTarget, FiEye, FiMapPin, FiMail, FiPhone } from 'react-icons/fi'
import { FaFlag } from 'react-icons/fa'
import profileImage from '../assets/profile.png'
import './About.css'

function About() {
  const { t, language } = useLanguage()

  const education = [
    { year: '2014', name: t('education.kibengaNursery'), level: 'Nursery' },
    { year: '2015 - 2020', name: t('education.kibengaPrimary'), level: 'Primary' },
    { year: '2021', name: t('education.africaKayonza'), level: 'Primary' },
    { year: '2022 - 2023', name: t('education.kabirizi'), level: 'Secondary' },
    { year: '2024 - Present', name: t('education.kageyo'), level: t('education.softwareDev') }
  ]

  const skills = [
    'Full-Stack Development', 'React', 'Node.js', 'MongoDB', 
    'AI/ML', 'Cybersecurity', 'Problem Solving', 'Team Leadership'
  ]

  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="display-text gold-text">{t('about.title')}</h1>
            <div className="hero-badges">
              <span className="badge"><FaFlag /> Rwandan</span>
              <span className="badge"><FiMapPin /> Kigali, Rwanda</span>
              <span className="badge">{language === 'rw' ? 'Imyaka 16' : '16 Years Old'}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="about-bio section">
        <div className="container">
          <div className="bio-grid">
            <motion.div 
              className="bio-image"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="image-frame">
                <img src={profileImage} alt="Kagaba Divine portrait" className="profile-image" />
              </div>
            </motion.div>
            
            <motion.div 
              className="bio-content"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>{language === 'rw' ? 'Ubufatanyi bwanje' : 'My Story'}</h2>
              <p>{t('about.bio')}</p>
              <p>{t('about.story')}</p>
              
              <div className="mission-vision">
                <div className="mv-item">
                  <FiTarget className="mv-icon" />
                  <h4>Mission</h4>
                  <p>{t('about.mission')}</p>
                </div>
                <div className="mv-item">
                  <FiEye className="mv-icon" />
                  <h4>Vision</h4>
                  <p>{t('about.vision')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="about-education section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="display-text gold-text">{t('education.title')}</h2>
          </motion.div>

          <div className="timeline">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-content card">
                  <span className="timeline-year">{edu.year}</span>
                  <h3>{edu.name}</h3>
                  <span className="timeline-level">{edu.level}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="about-skills section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="display-text gold-text">{t('skills.title')}</h2>
          </motion.div>

          <div className="skills-cloud">
            {skills.map((skill, index) => (
              <motion.span
                key={index}
                className="skill-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
