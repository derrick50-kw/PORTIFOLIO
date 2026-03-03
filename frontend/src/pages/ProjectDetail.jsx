import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowLeft, FiCalendar } from 'react-icons/fi'
import './ProjectDetail.css'

function ProjectDetail() {
  const { slug } = useParams()

  // Mock project data
  const project = {
    title: 'AI Learning Platform',
    description: 'An intelligent e-learning system with personalized recommendations and adaptive learning paths.',
    fullDescription: 'A comprehensive AI-powered learning platform that revolutionizes education in Africa. Features include personalized learning paths, intelligent tutoring, progress tracking, and interactive assessments. Built with modern technologies and best practices for scalability and performance.',
    category: 'AI',
    technologies: ['React', 'Node.js', 'MongoDB', 'TensorFlow', 'Express'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    date: '2024-01-15',
    featured: true
  }

  return (
    <div className="project-detail-page">
      <section className="project-hero">
        <div className="container">
          <Link to="/projects" className="back-link">
            <FiArrowLeft /> Back to Projects
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="project-category">{project.category}</span>
            <h1 className="display-text gold-text">{project.title}</h1>
            <p className="project-description">{project.description}</p>
            
            <div className="project-meta">
              <span><FiCalendar /> {project.date}</span>
            </div>

            <div className="project-actions">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <FiGithub /> View Code
              </a>
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <FiExternalLink /> Live Demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="project-content section">
        <div className="container">
          <motion.div
            className="project-main"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2>Project Overview</h2>
            <p>{project.fullDescription}</p>

            <h3>Technologies Used</h3>
            <div className="tech-list">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
