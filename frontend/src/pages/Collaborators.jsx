import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaGlobe, FaEnvelope } from 'react-icons/fa'
import './Collaborators.css'

// Placeholder collaborators data - to be updated with actual information
const collaborators = [
  { id: 1, name: 'Collaborator 1', role: 'Developer', bio: 'Full-stack developer with expertise in React and Node.js', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 2, name: 'Collaborator 2', role: 'Designer', bio: 'UI/UX designer passionate about creating beautiful interfaces', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 3, name: 'Collaborator 3', role: 'AI Engineer', bio: 'Machine learning specialist and AI innovator', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 4, name: 'Collaborator 4', role: 'Backend Developer', bio: 'Expert in database design and API development', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 5, name: 'Collaborator 5', role: 'Mobile Developer', bio: 'React Native and Flutter developer', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 6, name: 'Collaborator 6', role: 'DevOps Engineer', bio: 'Cloud infrastructure and CI/CD specialist', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 7, name: 'Collaborator 7', role: 'Data Scientist', bio: 'Data analysis and visualization expert', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 8, name: 'Collaborator 8', role: 'Security Expert', bio: 'Cybersecurity specialist and ethical hacker', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 9, name: 'Collaborator 9', role: 'Frontend Developer', bio: 'React and Vue.js specialist', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 10, name: 'Collaborator 10', role: 'Product Manager', bio: 'Product strategy and agile methodology expert', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 11, name: 'Collaborator 11', role: 'Blockchain Developer', bio: 'Web3 and smart contract developer', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 12, name: 'Collaborator 12', role: 'Cloud Architect', bio: 'AWS and Azure cloud solutions expert', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 13, name: 'Collaborator 13', role: 'QA Engineer', bio: 'Quality assurance and testing specialist', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 14, name: 'Collaborator 14', role: 'Technical Writer', bio: 'Documentation and technical content creator', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 15, name: 'Collaborator 15', role: 'UI Designer', bio: 'User interface design and branding expert', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 16, name: 'Collaborator 16', role: 'ML Engineer', bio: 'Machine learning model development specialist', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 17, name: 'Collaborator 17', role: 'Systems Analyst', bio: 'Business analysis and system design expert', email: '', github: '', linkedin: '', twitter: '', website: '' },
  { id: 18, name: 'Collaborator 18', role: 'Startup Advisor', bio: 'Entrepreneurship and business growth mentor', email: '', github: '', linkedin: '', twitter: '', website: '' },
]

function Collaborators() {
  return (
    <div className="collaborators-page">
      <section className="collaborators-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="display-text gold-text">Our Collaborators</h1>
            <p className="collaborators-subtitle">
              Meet the amazing team behind our projects. Together we're building the future of technology in Africa.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="collaborators-grid section">
        <div className="container">
          <div className="collaborators-cards">
            {collaborators.map((collaborator, index) => (
              <motion.div
                key={collaborator.id}
                className="collaborator-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="collaborator-image">
                  {collaborator.image ? (
                    <img src={collaborator.image} alt={collaborator.name} />
                  ) : (
                    <div className="collaborator-avatar">
                      <span>{collaborator.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                  )}
                </div>
                <div className="collaborator-info">
                  <h3 className="collaborator-name">{collaborator.name}</h3>
                  <span className="collaborator-role">{collaborator.role}</span>
                  <p className="collaborator-bio">{collaborator.bio}</p>
                  <div className="collaborator-links">
                    {collaborator.email && (
                      <a href={`mailto:${collaborator.email}`} className="collaborator-link" title="Email">
                        <FaEnvelope />
                      </a>
                    )}
                    {collaborator.github && (
                      <a href={collaborator.github} target="_blank" rel="noopener noreferrer" className="collaborator-link" title="GitHub">
                        <FaGithub />
                      </a>
                    )}
                    {collaborator.linkedin && (
                      <a href={collaborator.linkedin} target="_blank" rel="noopener noreferrer" className="collaborator-link" title="LinkedIn">
                        <FaLinkedin />
                      </a>
                    )}
                    {collaborator.twitter && (
                      <a href={collaborator.twitter} target="_blank" rel="noopener noreferrer" className="collaborator-link" title="Twitter">
                        <FaTwitter />
                      </a>
                    )}
                    {collaborator.website && (
                      <a href={collaborator.website} target="_blank" rel="noopener noreferrer" className="collaborator-link" title="Website">
                        <FaGlobe />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="collaborators-cta section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2>Want to Collaborate?</h2>
            <p>We're always looking for new collaborators to join our team and work on exciting projects.</p>
            <a href="/contact" className="btn btn-primary">Get in Touch</a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Collaborators
