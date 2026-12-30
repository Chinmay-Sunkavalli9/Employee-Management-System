import { useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import API from '../services/api'

function AddAdmin() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      await API.post('/auth/register-admin', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      })

      setSuccess('New Admin created successfully!')

      setFormData({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
      })

    } catch (err) {
      setError(
        err.response?.data?.detail || 'Unable to create Admin'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/')
  }

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* Sidebar */}
      <div
        className="text-white p-3"
        style={{
          width: '250px',
          minHeight: '100vh',
          backgroundColor: '#172554',
        }}
      >
        <h4 className="text-center fw-bold py-3">EMS</h4>
        <hr />

        <NavLink
          to="/dashboard"
          className="d-block text-white text-decoration-none p-3 rounded mb-2"
        >
          🏠 Dashboard
        </NavLink>

        <NavLink
          to="/employees"
          className="d-block text-white text-decoration-none p-3 rounded mb-2"
        >
          👥 Employees
        </NavLink>

        <NavLink
          to="/add-admin"
          className="d-block text-white text-decoration-none p-3 rounded mb-2"
          style={{ backgroundColor: '#2563eb' }}
        >
          ➕ Add Admin
        </NavLink>

        <NavLink
          to="/profile"
          className="d-block text-white text-decoration-none p-3 rounded mb-2"
        >
          👤 Admin Profile
        </NavLink>

        <hr />

        <button
          className="btn btn-danger w-100 mt-3"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
  <div className="flex-grow-1 p-4 d-flex flex-column align-items-center justify-content-center">

        <h2 className="fw-bold">Add Admin</h2>

        <p className="text-muted">
          Create a new Admin account
        </p>

        <div
          className="card border-0 shadow-sm mt-4"
          style={{ width: '100%', maxWidth: '450px' }}
        >
          <div className="card-body p-4">

            <h5 className="fw-bold mb-4">
              Admin Registration
            </h5>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            {success && (
              <div className="alert alert-success">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Username
                </label>

                <input
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Enter username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">
                  Confirm Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? 'Creating Admin...' : 'Create Admin'}
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  )
}

export default AddAdmin