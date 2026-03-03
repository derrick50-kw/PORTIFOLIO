import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3, FaJs, FaGitAlt, FaGithub, FaDatabase 
} from 'react-icons/fa'
import { SiMongodb, SiExpress, SiVite, SiVisualstudiocode } from 'react-icons/si'
import './Skills.css'

function Skills() {
  const { t } = useLanguage()

  const skillCategories = [
    {
      title: t('skills.frontend'),
      skills: [
        { name: 'HTML5', icon: FaHtml5, level: 95 },
        { name: 'CSS3', icon: FaCss3, level: 90 },
        { name: 'JavaScript', icon: FaJs, level: 85 },
        { name: 'React', icon: FaReact, level: 80 }
      ]
    },
    {
      title: t('skills.backend'),
      skills: [
        { name: 'Node.js', icon: FaNodeJs, level: 75 },
        { name: 'Express', icon: SiExpress, level: 70 }
      ]
    },
    {
      title: t('skills.database'),
      skills: [
        { name: 'MongoDB', icon: SiMongodb, level: 75 },
        { name: 'MySQL', icon: FaDatabase, level: 65 }
      ]
    },
    {
      title: t('skills.tools'),
      skills: [
        { name: 'Git', icon: FaGitAlt, level: 85 },
        { name: 'GitHub', icon: FaGithub, level: 90 },
        { name: 'VS Code', icon: SiVisualstudiocode, level: 95 },
        { name: 'Vite', icon: SiVite, level: 80 }
      ]
    }
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <section className="skills section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="display-text gold-text">{t('skills.title')}</h2>
        </motion.div>

        <motion.div 
          className="skills-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div 
              key={catIndex} 
              className="skill-category card"
              variants={item}
            >
              <h3>{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <skill.icon className="skill-icon" />
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
