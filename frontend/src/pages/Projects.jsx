import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { FiGithub, FiExternalLink, FiFilter } from 'react-icons/fi'
import './Projects.css'

function Projects() {
  const { t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'AI', 'Education', 'E-Commerce', 'Media', 'Healthcare']

  const projects = [
    {
      id: 1,
      title: 'AI Learning Platform',
      description: 'An intelligent e-learning system with personalized recommendations and adaptive learning paths.',
      fullDescription: 'A comprehensive AI-powered learning platform that revolutionizes education in Africa. Features include personalized learning paths, intelligent tutoring, progress tracking, and interactive assessments.',
      category: 'AI',
      technologies: ['React', 'Node.js', 'MongoDB', 'TensorFlow'],
      image: null,
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 2,
      title: 'E-Commerce System',
      description: 'Full-featured online store with payment integration, inventory management, and admin dashboard.',
      fullDescription: 'A complete e-commerce solution with cart functionality, secure payment processing, inventory management, and comprehensive admin controls.',
      category: 'E-Commerce',
      technologies: ['React', 'Express', 'MySQL', 'Stripe'],
      image: null,
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 3,
      title: 'Healthcare Portal',
      description: 'Patient management and appointment booking system for healthcare facilities.',
      fullDescription: 'A comprehensive healthcare management system enabling patients to book appointments, access medical records, and communicate with healthcare providers.',
      category: 'Healthcare',
      technologies: ['React', 'Node.js', 'MongoDB', 'WebRTC'],
      image: null,
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 4,
      title: 'Smart Attendance System',
      description: 'AI-powered attendance tracking using face recognition technology.',
      fullDescription: 'An innovative attendance management system using computer vision and deep learning for automatic face recognition and attendance logging.',
      category: 'AI',
      technologies: ['Python', 'OpenCV', 'React', 'Flask'],
      image: null,
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 5,
      title: 'School Management System',
      description: 'Complete school administration software with student, teacher, and parent portals.',
      fullDescription: 'A comprehensive school management solution covering admissions, academics, examinations, fee management, and communication between stakeholders.',
      category: 'Education',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      image: null,
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 6,
      title: 'Media Streaming Platform',
      description: 'Video streaming service with adaptive bitrate and content management system.',
      fullDescription: 'A Netflix-like streaming platform with adaptive streaming, user profiles, watch history, and content management for administrators.',
      category: 'Media',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS S3'],
      image: null,
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  ]

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter)

  return (
    <div className="projects-page">
      <section className="projects-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="display-text gold-text">{t('projects.title')}</h1>
            <p>{t('projects.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="projects-content section">
        <div className="container">
          {/* Filters */}
          <motion.div 
            className="projects-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <FiFilter className="filter-icon" />
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {t(`projects.filter${filter}`)}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="project-image">
                  <div className="image-placeholder">
                    <span className="gothic-text">{project.title.substring(0, 2)}</span>
                  </div>
                  <span className="project-category">{project.category}</span>
                </div>
                
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  
                  <div className="project-tech">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <FiGithub /> Code
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                      <FiExternalLink /> Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Projects
