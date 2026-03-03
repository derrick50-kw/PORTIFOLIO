import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaDownload, FaPrint, FaEnvelope, FaPhone, FaMapMarker, FaFlag, FaCalendar } from 'react-icons/fa'
import { SITE_CONFIG } from '../constants/siteConfig'
import './CV.css'

function CV() {
  const [isPrinting, setIsPrinting] = useState(false)

  const personalInfo = {
    name: 'KWIZERA DERRICK',
    title: 'Full-Stack Developer & AI Innovator',
    email: 'derrickkwizera771@gmail.com',
    phone: '0723142765',
    location: 'Kigali, Rwanda',
    dob: 'August 3, 2008',
    nationality: 'Rwandan'
  }

  const education = [
    {
      school: 'Kageyo TVET School',
      location: 'Rwanda',
      period: '2024 - Present',
      level: 'L3 Software Development',
      status: 'Ongoing'
    },
    {
      school: 'Kabirizi Secondary School',
      location: 'Rwanda',
      period: '2022 - 2023',
      level: 'Secondary Education',
      status: 'National Examination Passed'
    },
    {
      school: 'Africa Kayonza Newlife School',
      location: 'Rwanda',
      period: '2021',
      level: 'Lower Secondary Studies',
      status: 'Completed'
    },
    {
      school: 'Kibenga Primary School',
      location: 'Rwanda',
      period: '2014 - 2020',
      level: 'Primary Education',
      status: 'National Examination Passed'
    }
  ]

  const skills = {
    programming: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    tools: ['Firebase Hosting', 'phpMyAdmin', 'Postman', 'Git'],
    development: ['Full-Stack Website Development', 'Authentication Systems', 'Database Design', 'Exam Systems', 'UI/UX Design']
  }

  const projects = [
    {
      name: 'RwandLearn Hub',
      description: 'E-Learning Management System with multi-role platform (Student, Teacher, Class Teacher, Admin), secure registration, timed exams with question shuffling, and multilingual support.'
    },
    {
      name: 'Derrick Films',
      description: 'Online Movie Streaming Platform with movie browsing, search functionality, user accounts, and subscription-based features.'
    },
    {
      name: 'Derrick AI',
      description: 'AI Chatbot Concept for education and general knowledge support.'
    },
    {
      name: 'Telemedicine Platform',
      description: 'Virtual consultations concept with wearable health monitoring integration for healthcare accessibility in Rwanda.'
    }
  ]

  const strengths = [
    'Strong problem-solving ability',
    'Fast learner and self-driven',
    'Creative system thinker',
    'Leadership mindset',
    'High interest in innovation and entrepreneurship'
  ]

  const languages = [
    { language: 'English', level: 'Good' },
    { language: 'Kinyarwanda', level: 'Fluent' }
  ]

  const handlePrint = () => {
    setIsPrinting(true)
    window.print()
    setTimeout(() => setIsPrinting(false), 1000)
  }

  return (
    <div className="cv-page">
      <div className="cv-actions">
        <button className="cv-btn" onClick={handlePrint}>
          <FaPrint /> Print / Save as PDF
        </button>
      </div>

      <div className="cv-container" id="cv-content">
        {/* Header */}
        <header className="cv-header">
          <div className="cv-header-content">
            <h1 className="cv-name">{personalInfo.name}</h1>
            <p className="cv-title">{personalInfo.title}</p>
            <div className="cv-contact-info">
              <span><FaEnvelope /> {personalInfo.email}</span>
              <span><FaPhone /> {personalInfo.phone}</span>
              <span><FaMapMarker /> {personalInfo.location}</span>
              <span><FaCalendar /> {personalInfo.dob}</span>
              <span><FaFlag /> {personalInfo.nationality}</span>
            </div>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="cv-section">
          <h2 className="cv-section-title">PROFESSIONAL SUMMARY</h2>
          <p className="cv-summary">
            Ambitious and highly motivated Software Development student at Kageyo TVET School with strong 
            skills in full-stack web development, system design, and digital innovation. Passionate about 
            building scalable platforms in e-learning, AI systems, and healthcare technology. Dedicated to 
            using technology to create impactful solutions for Rwanda and Africa.
          </p>
        </section>

        {/* Education */}
        <section className="cv-section">
          <h2 className="cv-section-title">EDUCATION</h2>
          <div className="cv-timeline">
            {education.map((edu, index) => (
              <motion.div 
                key={index} 
                className="cv-timeline-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="cv-timeline-dot"></div>
                <div className="cv-timeline-content">
                  <h3 className="cv-school">{edu.school}</h3>
                  <p className="cv-school-location">{edu.location}</p>
                  <p className="cv-period">{edu.period}</p>
                  <p className="cv-level">{edu.level}</p>
                  <p className="cv-status">{edu.status}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="cv-section">
          <h2 className="cv-section-title">TECHNICAL SKILLS</h2>
          
          <div className="cv-skills-category">
            <h3>Programming & Web Technologies</h3>
            <div className="cv-skills-tags">
              {skills.programming.map((skill, index) => (
                <span key={index} className="cv-skill-tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="cv-skills-category">
            <h3>Tools & Platforms</h3>
            <div className="cv-skills-tags">
              {skills.tools.map((skill, index) => (
                <span key={index} className="cv-skill-tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="cv-skills-category">
            <h3>System Development</h3>
            <div className="cv-skills-tags">
              {skills.development.map((skill, index) => (
                <span key={index} className="cv-skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Project Experience */}
        <section className="cv-section">
          <h2 className="cv-section-title">PROJECT EXPERIENCE</h2>
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              className="cv-project"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="cv-project-name">{project.name}</h3>
              <p className="cv-project-description">{project.description}</p>
            </motion.div>
          ))}
        </section>

        {/* Strengths */}
        <section className="cv-section">
          <h2 className="cv-section-title">STRENGTHS</h2>
          <ul className="cv-strengths-list">
            {strengths.map((strength, index) => (
              <li key={index}>{strength}</li>
            ))}
          </ul>
        </section>

        {/* Career Objective */}
        <section className="cv-section">
          <h2 className="cv-section-title">CAREER OBJECTIVE</h2>
          <p className="cv-objective">
            To become a professional Full-Stack Developer and AI Innovator contributing to digital 
            transformation in Rwanda and across Africa by building scalable and impactful technology solutions.
          </p>
        </section>

        {/* Languages */}
        <section className="cv-section">
          <h2 className="cv-section-title">LANGUAGES</h2>
          <div className="cv-languages">
            {languages.map((lang, index) => (
              <div key={index} className="cv-language-item">
                <span className="cv-language-name">{lang.language}</span>
                <span className="cv-language-level">{lang.level}</span>
              </div>
            ))}
          </div>
        </section>

        {/* References */}
        <section className="cv-section">
          <h2 className="cv-section-title">REFERENCES</h2>
          <p className="cv-references">Available upon request</p>
        </section>
      </div>
    </div>
  )
}

export default CV
