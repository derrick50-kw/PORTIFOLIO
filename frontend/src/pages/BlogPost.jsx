import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiCalendar, FiUser, FiShare2 } from 'react-icons/fi'
import './BlogPost.css'

function BlogPost() {
  const { slug } = useParams()

  const post = {
    title: 'The Future of AI in African Education',
    content: 'Full content here...',
    category: 'AI',
    author: 'Kwizera Derrick',
    date: '2024-01-15',
    readTime: '5 min read'
  }

  return (
    <div className="blog-post-page">
      <section className="blog-post-hero">
        <div className="container">
          <Link to="/blog" className="back-link">
            <FiArrowLeft /> Back to Blog
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="post-category">{post.category}</span>
            <h1 className="display-text gold-text">{post.title}</h1>
            
            <div className="post-meta">
              <span><FiUser /> {post.author}</span>
              <span><FiCalendar /> {post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="blog-post-content section">
        <div className="container">
          <motion.div
            className="post-body"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p>Content coming soon...</p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default BlogPost
