import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi'
import Hero from '../components/Home/Hero'
import AboutPreview from '../components/Home/AboutPreview'
import Skills from '../components/Home/Skills'
import ProjectsPreview from '../components/Home/ProjectsPreview'
import Testimonials from '../components/Home/Testimonials'
import ContactCTA from '../components/Home/ContactCTA'
import './Home.css'

function Home() {
  const { t } = useLanguage()

  return (
    <div className="home">
      {/* Hero Section */}
      <Hero />

      {/* About Preview */}
      <AboutPreview />

      {/* Skills Section */}
      <Skills />

      {/* Projects Preview */}
      <ProjectsPreview />

      {/* Testimonials */}
      <Testimonials />

      {/* Contact CTA */}
      <ContactCTA />
    </div>
  )
}

export default Home
