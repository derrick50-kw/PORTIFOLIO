import { Outlet, NavLink, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from '../common/ScrollToTop'
import LoadingScreen from '../common/LoadingScreen'
import LiveChatWidget from '../common/LiveChatWidget'
import { useState, useEffect } from 'react'
import { FiHome, FiUser, FiFolder, FiUsers, FiFileText, FiMail, FiFile, FiGithub, FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi'
import { SITE_CONFIG } from '../../constants/siteConfig'
import './Layout.css'

function Layout() {
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  const navLinks = [
    { path: '/', icon: <FiHome />, label: 'Home' },
    { path: '/about', icon: <FiUser />, label: 'About' },
    { path: '/projects', icon: <FiFolder />, label: 'Projects' },
    { path: '/collaborators', icon: <FiUsers />, label: 'Team' },
    { path: '/blog', icon: <FiFileText />, label: 'Blog' },
    { path: '/contact', icon: <FiMail />, label: 'Contact' },
    { path: '/cv', icon: <FiFile />, label: 'CV' },
  ]

  return (
    <div className="layout">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="neon-text">KD</span>
        </div>
        
        <nav className="sidebar-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              title={link.label}
            >
              {link.icon}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-social">
          {SITE_CONFIG.socialLinks.github && (
            <a href={SITE_CONFIG.socialLinks.github} target="_blank" rel="noopener noreferrer" className="sidebar-social-link">
              <FiGithub />
            </a>
          )}
          {SITE_CONFIG.socialLinks.linkedin && (
            <a href={SITE_CONFIG.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="sidebar-social-link">
              <FiLinkedin />
            </a>
          )}
          {SITE_CONFIG.socialLinks.twitter && (
            <a href={SITE_CONFIG.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="sidebar-social-link">
              <FiTwitter />
            </a>
          )}
          {SITE_CONFIG.socialLinks.instagram && (
            <a href={`https://instagram.com/${SITE_CONFIG.socialLinks.instagram}`} target="_blank" rel="noopener noreferrer" className="sidebar-social-link">
              <FiInstagram />
            </a>
          )}
        </div>
      </aside>

      <div className="layout-main">
        <Navbar />
        <main className="main-content">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollToTop />
      <LiveChatWidget />
    </div>
  )
}

export default Layout
