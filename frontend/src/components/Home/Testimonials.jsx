import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { FaQuoteLeft } from 'react-icons/fa'
import './Testimonials.css'

function Testimonials() {
  const { t } = useLanguage()

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Tech Mentor',
      company: 'Global Tech Initiative',
      content: 'Derrick shows exceptional talent for his age. His understanding of full-stack development and AI concepts is remarkable.',
      avatar: 'SJ'
    },
    {
      name: 'Emmanuel R.',
      role: 'Instructor',
      company: 'Kageyo TVET School',
      content: 'One of the most dedicated students I\'ve taught. His passion for technology and innovation is inspiring.',
      avatar: 'ER'
    },
    {
      name: 'David M.',
      role: 'Software Engineer',
      company: 'Tech Company',
      content: 'Impressive problem-solving skills and the ability to learn complex concepts quickly. A future leader in African tech.',
      avatar: 'DM'
    }
  ]

  return (
    <section className="testimonials section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="display-text gold-text">{t('testimonials.title')}</h2>
          <p>{t('testimonials.subtitle')}</p>
        </motion.div>

        <motion.div 
          className="testimonials-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="testimonial-card card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <FaQuoteLeft className="quote-icon" />
              <p className="testimonial-content">{testimonial.content}</p>
              <div className="testimonial-author">
                <div className="avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.role}, {testimonial.company}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
