import { useEffect, useMemo, useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { blogAPI } from '../services/api'
import './ProjectManager.css'

const INITIAL_FORM = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: '',
  tags: '',
  published: false
}

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

function BlogManager() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [editingId, setEditingId] = useState(null)

  const isEditing = useMemo(() => Boolean(editingId), [editingId])

  const loadPosts = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await blogAPI.getAdminAll()
      setPosts(response.data || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load blog posts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    const nextValue = type === 'checkbox' ? checked : value
    setFormData((prev) => {
      const next = { ...prev, [name]: nextValue }
      if (name === 'title' && !isEditing) {
        next.slug = slugify(value)
      }
      return next
    })
  }

  const resetForm = () => {
    setFormData(INITIAL_FORM)
    setEditingId(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title || !formData.slug || !formData.content) {
      setError('Title, slug, and content are required')
      return
    }

    try {
      setSaving(true)
      setError('')

      const payload = {
        title: formData.title,
        slug: formData.slug,
        excerpt: formData.excerpt,
        content: formData.content,
        category: formData.category,
        tags: formData.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        published: formData.published
      }

      if (editingId) {
        await blogAPI.update(editingId, payload)
      } else {
        await blogAPI.create(payload)
      }

      await loadPosts()
      resetForm()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save blog post')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (post) => {
    setEditingId(post._id)
    setFormData({
      title: post.title || '',
      slug: post.slug || '',
      excerpt: post.excerpt || '',
      content: post.content || '',
      category: post.category || '',
      tags: (post.tags || []).join(', '),
      published: Boolean(post.published)
    })
    setError('')
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this blog post?')
    if (!confirmed) return

    try {
      await blogAPI.delete(id)
      await loadPosts()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete blog post')
    }
  }

  return (
    <div className="project-manager">
      <div className="manager-header">
        <h1>Manage Blog Posts</h1>
        <button className="btn btn-primary" onClick={resetForm}>
          <FiPlus /> New Post
        </button>
      </div>

      <form className="manager-form card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <input
            className="input"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            name="slug"
            placeholder="Slug"
            value={formData.slug}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
          />
          <input
            className="input"
            name="tags"
            placeholder="Tags (comma separated)"
            value={formData.tags}
            onChange={handleChange}
          />
        </div>

        <textarea
          className="textarea"
          name="excerpt"
          placeholder="Excerpt"
          value={formData.excerpt}
          onChange={handleChange}
        />

        <textarea
          className="textarea"
          name="content"
          placeholder="Full content"
          value={formData.content}
          onChange={handleChange}
          required
        />

        <label className="feature-check">
          <input type="checkbox" name="published" checked={formData.published} onChange={handleChange} />
          Published
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEditing ? 'Update Post' : 'Create Post'}
          </button>
          {isEditing && (
            <button type="button" className="btn btn-secondary" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {error && <p className="manager-error">{error}</p>}

      <div className="manager-table card">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4">Loading...</td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td colSpan="4">No blog posts found.</td>
              </tr>
            ) : posts.map((post) => (
              <tr key={post._id}>
                <td>{post.title}</td>
                <td><span className="badge">{post.category}</span></td>
                <td>{post.published ? 'Published' : 'Draft'}</td>
                <td className="actions">
                  <button className="action-btn" onClick={() => handleEdit(post)}><FiEdit2 /></button>
                  <button className="action-btn delete" onClick={() => handleDelete(post._id)}><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default BlogManager
