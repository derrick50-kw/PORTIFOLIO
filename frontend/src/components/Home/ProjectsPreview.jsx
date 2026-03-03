import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { FiArrowRight, FiGithub, FiExternalLink } from 'react-icons/fi'
import './ProjectsPreview.css'

function ProjectsPreview() {
  const { t } = useLanguage()

  const projects = [
    {
      title: 'AI Learning Platform',
      description: 'An intelligent e-learning system with personalized recommendations',
      category: 'AI',
      tech: ['React', 'Node.js', 'MongoDB'],
      featured: true,
      githubLink: 'https://github.com/kwizera-derrick',
      demoLink: 'https://kwizera.dev/projects/ai-learning-platform'
    },
    {
      title: 'E-Commerce System',
      description: 'Full-featured online store with payment integration',
      category: 'E-Commerce',
      tech: ['React', 'Express', 'MySQL'],
      featured: true,
      githubLink: 'https://github.com/kwizera-derrick',
      demoLink: 'https://kwizera.dev/projects/ecommerce-system'
    },
    {
      title: 'Healthcare Portal',
      description: 'Patient management and appointment booking system',
      category: 'Healthcare',
      tech: ['React', 'Node.js', 'MongoDB'],
      featured: false,
      githubLink: 'https://github.com/kwizera-derrick',
      demoLink: 'https://kwizera.dev/projects/healthcare-portal'
    }
  ]

  return (
    <section className="projects-preview section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="display-text gold-text">{t('projects.title')}</h2>
          <p>{t('projects.subtitle')}</p>
        </motion.div>

        <motion.div 
          className="projects-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="project-badge">{project.category}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.githubLink} className="project-link" target="_blank" rel="noopener noreferrer">
                  <FiGithub /> Code
                </a>
                <a href={project.demoLink} className="project-link" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> Demo
                </a>
              </div>
              {project.featured && (
                <span className="featured-badge">{t('projects.featured')}</span>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="projects-cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link to="/projects" className="btn btn-primary">
            {t('common.viewAll')} <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsPreview
