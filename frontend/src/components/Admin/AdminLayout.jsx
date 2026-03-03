import { Outlet, Navigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FiHome, FiFolder, FiFileText, FiMessageSquare, FiLogOut, FiMenu } from 'react-icons/fi'
import { useState } from 'react'
import './AdminLayout.css'

function AdminLayout() {
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const menuItems = [
    { path: '/admin', icon: FiHome, label: 'Dashboard' },
    { path: '/admin/projects', icon: FiFolder, label: 'Projects' },
    { path: '/admin/blog', icon: FiFileText, label: 'Blog Posts' },
    { path: '/admin/messages', icon: FiMessageSquare, label: 'Messages' }
  ]

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            <span className="gothic-text gold-glow">KD</span>
          </Link>
          <span className="admin-badge">Admin</span>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="nav-item"
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="nav-item">
            <FiHome />
            <span>View Site</span>
          </Link>
          <button onClick={logout} className="nav-item logout">
            <FiLogOut />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header-bar">
          <button 
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FiMenu />
          </button>
          <h1>Admin Panel</h1>
          <div className="header-user">
            <span>{user?.email}</span>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default AdminLayout
