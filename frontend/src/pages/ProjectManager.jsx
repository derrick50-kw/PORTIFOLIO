import { useEffect, useMemo, useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { projectsAPI } from '../services/api'
import './ProjectManager.css'

const INITIAL_FORM = {
  title: '',
  slug: '',
  description: '',
  category: 'Other',
  featured: false,
  order: 0,
  technologies: ''
}

const CATEGORIES = ['AI', 'Education', 'E-Commerce', 'Media', 'Healthcare', 'Other']

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

function ProjectManager() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [editingId, setEditingId] = useState(null)

  const isEditing = useMemo(() => Boolean(editingId), [editingId])

  const loadProjects = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await projectsAPI.getAll()
      setProjects(response.data || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProjects()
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
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title || !formData.slug || !formData.description) {
      setError('Title, slug and description are required')
      return
    }

    try {
      setSaving(true)
      setError('')

      const payload = {
        title: formData.title,
        slug: formData.slug,
        description: formData.description,
        category: formData.category,
        featured: formData.featured,
        order: Number(formData.order) || 0,
        technologies: formData.technologies
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      }

      if (editingId) {
        await projectsAPI.update(editingId, payload)
      } else {
        await projectsAPI.create(payload)
      }

      await loadProjects()
      resetForm()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save project')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (project) => {
    setEditingId(project._id)
    setFormData({
      title: project.title || '',
      slug: project.slug || '',
      description: project.description || '',
      category: project.category || 'Other',
      featured: Boolean(project.featured),
      order: project.order ?? 0,
      technologies: (project.technologies || []).join(', ')
    })
    setError('')
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this project?')
    if (!confirmed) return

    try {
      await projectsAPI.delete(id)
      await loadProjects()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete project')
    }
  }

  return (
    <div className="project-manager">
      <div className="manager-header">
        <h1>Manage Projects</h1>
        <button className="btn btn-primary" onClick={resetForm}>
          <FiPlus /> New Project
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
          <select className="select" name="category" value={formData.category} onChange={handleChange}>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <input
            className="input"
            name="order"
            type="number"
            placeholder="Order"
            value={formData.order}
            onChange={handleChange}
          />
        </div>

        <textarea
          className="textarea"
          name="description"
          placeholder="Short description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="technologies"
          placeholder="Technologies (comma separated)"
          value={formData.technologies}
          onChange={handleChange}
        />

        <label className="feature-check">
          <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} />
          Featured project
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEditing ? 'Update Project' : 'Create Project'}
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
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4">Loading...</td>
              </tr>
            ) : projects.length === 0 ? (
              <tr>
                <td colSpan="4">No projects found.</td>
              </tr>
            ) : projects.map((project) => (
              <tr key={project._id}>
                <td>{project.title}</td>
                <td><span className="badge">{project.category}</span></td>
                <td>{project.featured ? 'Yes' : 'No'}</td>
                <td className="actions">
                  <button className="action-btn" onClick={() => handleEdit(project)}><FiEdit2 /></button>
                  <button className="action-btn delete" onClick={() => handleDelete(project._id)}><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ProjectManager
