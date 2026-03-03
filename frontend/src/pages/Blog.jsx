import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi'
import './Blog.css'

function Blog() {
  const { t } = useLanguage()

  const posts = [
    {
      id: 1,
      title: 'The Future of AI in African Education',
      excerpt: 'Exploring how artificial intelligence can transform education across Africa...',
      content: 'Full content here...',
      category: 'AI',
      author: 'Kwizera Derrick',
      date: '2024-01-15',
      readTime: '5 min read',
      image: null
    },
    {
      id: 2,
      title: 'Building Scalable Web Applications with React',
      excerpt: 'A comprehensive guide to building performant React applications...',
      content: 'Full content here...',
      category: 'Development',
      author: 'Kwizera Derrick',
      date: '2024-01-10',
      readTime: '8 min read',
      image: null
    },
    {
      id: 3,
      title: 'My Journey as a Teenage Developer',
      excerpt: 'Sharing my experience learning to code at a young age...',
      content: 'Full content here...',
      category: 'Personal',
      author: 'Kwizera Derrick',
      date: '2024-01-05',
      readTime: '4 min read',
      image: null
    },
    {
      id: 4,
      title: 'Cybersecurity Best Practices for Developers',
      excerpt: 'Essential security practices every developer should know...',
      content: 'Full content here...',
      category: 'Security',
      author: 'Kwizera Derrick',
      date: '2023-12-28',
      readTime: '6 min read',
      image: null
    }
  ]

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="display-text gold-text">{t('blog.title')}</h1>
            <p>{t('blog.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="blog-content section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                className="blog-card card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="blog-image">
                  <div className="image-placeholder">
                    <span className="category-badge">{post.category}</span>
                  </div>
                </div>
                
                <div className="blog-body">
                  <div className="blog-meta">
                    <span><FiCalendar /> {post.date}</span>
                    <span><FiUser /> {post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  
                  <a href={`/blog/${post.id}`} className="read-more">
                    {t('blog.readMore')} <FiArrowRight />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
