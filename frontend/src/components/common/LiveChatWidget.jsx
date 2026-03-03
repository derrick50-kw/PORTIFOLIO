import { useState } from 'react'
import { FiMessageCircle, FiX, FiSend, FiLoader } from 'react-icons/fi'
import { messagesAPI } from '../../services/api'
import './LiveChatWidget.css'

function LiveChatWidget() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
    if (status.message) {
      setStatus({ type: '', message: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      await messagesAPI.create({
        name: formData.name,
        email: formData.email,
        subject: 'Live Chat Request',
        message: formData.message
      })

      setStatus({ type: 'success', message: 'Thanks! I received your message and will reply soon.' })
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setStatus({ type: 'error', message: 'Unable to send right now. Please try again later.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="live-chat-widget">
      {open && (
        <div className="live-chat-panel card">
          <div className="live-chat-header">
            <h4>Live Chat</h4>
            <button
              type="button"
              className="chat-icon-btn"
              onClick={() => setOpen(false)}
              aria-label="Close live chat"
            >
              <FiX />
            </button>
          </div>

          <p className="live-chat-subtitle">Send a quick message and I will get back to you.</p>

          {status.message && <div className={`chat-status ${status.type}`}>{status.message}</div>}

          <form className="live-chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              className="textarea"
              placeholder="Type your message..."
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <FiLoader className="spin" /> Sending...
                </>
              ) : (
                <>
                  <FiSend /> Send
                </>
              )}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open live chat"
      >
        {open ? <FiX /> : <FiMessageCircle />}
      </button>
    </div>
  )
}

export default LiveChatWidget
