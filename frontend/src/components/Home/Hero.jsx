import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { FiArrowRight, FiDownload, FiMail, FiMapPin, FiCode, FiZap, FiStar } from 'react-icons/fi'
import { FaFlag, FaRocket, FaBrain, FaStar } from 'react-icons/fa'
import { SITE_CONFIG } from '../../constants/siteConfig'
import './Hero.css'

function Hero() {
  const { t, language } = useLanguage()
  const [typedText, setTypedText] = useState('')
  
  const titles = language === 'rw' 
    ? ['Umubuyazi w\'Inyuma-njye', 'Umuhanzi wa AI', 'Umukozi w\'Ihererekana']
    : ['AI Builder', 'Full Stack Developer', 'Future Tech Leader']

  useEffect(() => {
    let currentIndex = 0
    let charIndex = 0
    let isDeleting = false
    
    const typeEffect = () => {
      const currentTitle = titles[currentIndex]
      
      if (isDeleting) {
        setTypedText(currentTitle.substring(0, charIndex - 1))
        charIndex--
      } else {
        setTypedText(currentTitle.substring(0, charIndex + 1))
        charIndex++
      }

      if (!isDeleting && charIndex === currentTitle.length) {
        isDeleting = true
        setTimeout(() => {}, 2000)
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        currentIndex = (currentIndex + 1) % titles.length
      }

      const typingSpeed = isDeleting ? 50 : 100
      setTimeout(typeEffect, typingSpeed)
    }

    const timeout = setTimeout(typeEffect, 1000)
    return () => clearTimeout(timeout)
  }, [titles])

  // Animated counter values
  const counters = [
    { value: 4, label: 'Projects Built', icon: <FiCode /> },
    { value: 2, label: 'Years Learning', icon: <FiZap /> },
    { value: 100, label: 'Passion %', icon: <FaStar /> },
    { value: 1, label: 'AI Vision', icon: <FaBrain /> }
  ]

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-glow-orb"></div>
        <div className="hero-grid"></div>
        
        {/* Floating Shapes */}
        <div className="floating-shapes">
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
        </div>
        
        <div className="hero-particles">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className={`particle ${i % 3 === 0 ? 'purple' : ''}`}
              initial={{ 
                x: Math.random() * 100 + '%',
                y: Math.random() * 100 + '%',
                opacity: 0
              }}
              animate={{ 
                y: [null, -100 + '%'],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3
              }}
            />
          ))}
        </div>
      </div>

      <div className="hero-content container">
        {/* Badge */}
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className="badge-icon">🇷🇼</span>
          <span className="badge-text">Kigali, Rwanda</span>
          <span>•</span>
          <span className="badge-text">16 Years Old</span>
          <span>•</span>
          <span className="badge-text">Software Developer</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="gradient-text">{t('hero.title')}</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          className="hero-mission"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <FaRocket style={{ marginRight: '8px', color: 'var(--neon-blue)' }} />
          {t('hero.mission')}
        </motion.div>

        <motion.div
          className="hero-typed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="typed-text">{typedText}</span>
          <span className="cursor">|</span>
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/projects" className="btn btn-primary">
            <FiArrowRight />
            {t('hero.viewProjects')}
          </Link>
          <a
            href={SITE_CONFIG.cvUrl}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiDownload />
            {t('hero.downloadCV')}
          </a>
          <Link to="/contact" className="btn btn-glass">
            <FiMail />
            {t('hero.contactMe')}
          </Link>
        </motion.div>

        <motion.div
          className="hero-counters"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          {counters.map((counter, index) => (
            <motion.div 
              key={index} 
              className="counter-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="counter-icon" style={{ color: 'var(--neon-blue)', marginBottom: '8px', display: 'block' }}>
                {counter.icon}
              </span>
              <span className="counter-value">
                <Counter value={counter.value} />
              </span>
              <span className="counter-label">{counter.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="scroll-mouse"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}

// Counter component
function Counter({ value }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return <>{count}</>
}

export default Hero
