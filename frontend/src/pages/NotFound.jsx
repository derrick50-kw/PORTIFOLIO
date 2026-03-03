import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHome, FiArrowLeft } from 'react-icons/fi'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found-page">
      <motion.div
        className="not-found-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="gothic-text gold-glow">404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <FiHome /> Back to Home
          </Link>
          <button onClick={() => window.history.back()} className="btn btn-secondary">
            <FiArrowLeft /> Go Back
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default NotFound
