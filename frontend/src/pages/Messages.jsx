import { useEffect, useState } from 'react'
import { FiCheck, FiTrash2 } from 'react-icons/fi'
import { messagesAPI } from '../services/api'
import './ProjectManager.css'

function Messages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadMessages = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await messagesAPI.getAll()
      setMessages(response.data || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load messages')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMessages()
  }, [])

  const handleMarkRead = async (id) => {
    try {
      await messagesAPI.markAsRead(id)
      await loadMessages()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to mark message as read')
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this message?')
    if (!confirmed) return

    try {
      await messagesAPI.delete(id)
      await loadMessages()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete message')
    }
  }

  return (
    <div className="project-manager">
      <div className="manager-header">
        <h1>Manage Messages</h1>
      </div>

      {error && <p className="manager-error">{error}</p>}

      <div className="messages-list">
        {loading ? (
          <div className="message-card card">Loading...</div>
        ) : messages.length === 0 ? (
          <div className="message-card card">No messages found.</div>
        ) : messages.map((msg) => (
          <div key={msg._id} className={`message-card card ${msg.read ? 'read' : ''}`}>
            <div className="message-header">
              <div className="message-from">
                <strong>{msg.name}</strong>
                <span>{msg.email}</span>
              </div>
              <div className="message-meta">
                <span className="message-date">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
                {!msg.read && <span className="unread-badge">New</span>}
              </div>
            </div>
            <h3>{msg.subject}</h3>
            <p>{msg.message}</p>
            <div className="message-actions">
              {!msg.read && (
                <button className="action-btn" onClick={() => handleMarkRead(msg._id)}>
                  <FiCheck /> Mark Read
                </button>
              )}
              <button className="action-btn delete" onClick={() => handleDelete(msg._id)}>
                <FiTrash2 /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Messages
