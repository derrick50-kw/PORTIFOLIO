import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { FiFolder, FiFileText, FiMessageSquare, FiUsers, FiEye, FiTrendingUp } from 'react-icons/fi'
import './AdminDashboard.css'

function AdminDashboard() {
  const { t } = useLanguage()

  const stats = [
    { icon: FiEye, label: t('admin.totalViews'), value: '1,234', color: 'gold' },
    { icon: FiFolder, label: t('admin.totalProjects'), value: '6', color: 'blue' },
    { icon: FiFileText, label: t('admin.totalPosts'), value: '4', color: 'green' },
    { icon: FiMessageSquare, label: t('admin.totalMessages'), value: '12', color: 'purple' }
  ]

  const recentActivity = [
    { action: 'New project added', time: '2 hours ago', type: 'project' },
    { action: 'New blog post published', time: '5 hours ago', type: 'blog' },
    { action: 'New message received', time: '1 day ago', type: 'message' },
    { action: 'New subscriber', time: '2 days ago', type: 'subscriber' }
  ]

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>{t('admin.dashboard')}</h1>
        <p>Welcome back to your admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`stat-icon ${stat.color}`}>
              <stat.icon />
            </div>
            <div className="stat-info">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="dashboard-grid">
        <motion.div
          className="chart-card card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3><FiTrendingUp /> Traffic Overview</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                <div key={i} className="bar" style={{ height: `${height}%` }}></div>
              ))}
            </div>
            <div className="chart-labels">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="activity-card card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {recentActivity.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className={`activity-dot ${activity.type}`}></div>
                <div className="activity-info">
                  <span className="activity-action">{activity.action}</span>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        className="quick-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <a href="/admin/projects" className="action-btn">
            <FiFolder /> Manage Projects
          </a>
          <a href="/admin/blog" className="action-btn">
            <FiFileText /> Manage Blog
          </a>
          <a href="/admin/messages" className="action-btn">
            <FiMessageSquare /> View Messages
          </a>
          <a href="/" className="action-btn">
            <FiEye /> View Site
          </a>
        </div>
      </motion.div>
    </div>
  )
}

export default AdminDashboard
