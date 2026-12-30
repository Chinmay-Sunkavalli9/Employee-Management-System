import { useEffect, useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import API from '../services/api'

function Profile() {
  const navigate = useNavigate()

  const [admin, setAdmin] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  })

  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token')

      const response = await API.get('/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setAdmin(response.data)
    } catch (err) {
      setError('Unable to load admin profile')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    })
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()

    setPasswordMessage('')
    setPasswordError('')

    if (passwordData.new_password.length < 8) {
      setPasswordError('New password must contain at least 8 characters')
      return
    }

    if (passwordData.new_password !== passwordData.confirm_password) {
      setPasswordError('New password and confirm password do not match')
      return
    }

    if (passwordData.current_password === passwordData.new_password) {
      setPasswordError('New password must be different from current password')
      return
    }

    try {
      setPasswordLoading(true)

      const token = localStorage.getItem('token')

      const response = await API.post(
        '/auth/change-password',
        passwordData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setPasswordMessage(response.data.message)

      setPasswordData({
        current_password: '',
        new_password: '',
        confirm_password: '',
      })

      setTimeout(() => {
        localStorage.removeItem('token')
        navigate('/')
      }, 2000)

    } catch (err) {
      setPasswordError(
        err.response?.data?.detail || 'Unable to change password'
      )
    } finally {
      setPasswordLoading(false)
    }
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
          to="/profile"
          className="d-block text-white text-decoration-none p-3 rounded mb-2"
          style={{ backgroundColor: '#2563eb' }}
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
      <div className="flex-grow-1 p-4 d-flex flex-column align-items-center">

        <h2 className="fw-bold">Admin Profile</h2>
        <p className="text-muted">Your account information</p>

        {loading && <p>Loading profile...</p>}

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {admin && (
          <div
            className="card border-0 shadow-sm mt-4"
            style={{ width: '100%', maxWidth: '450px' }}
          >
            <div className="card-body p-4">

              <div className="text-center mb-4">
                <div
                  className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center mx-auto"
                  style={{
                    width: '90px',
                    height: '90px',
                    fontSize: '35px',
                  }}
                >
                  👤
                </div>

                <h4 className="fw-bold mt-3">{admin.username}</h4>

                <span className="badge bg-success">
                  {admin.role}
                </span>
              </div>

              <hr />

              <div className="mb-3">
                <label className="text-muted">Admin ID</label>
                <h6>{admin.id}</h6>
              </div>

              <div className="mb-3">
                <label className="text-muted">Username</label>
                <h6>{admin.username}</h6>
              </div>

              <div className="mb-3">
                <label className="text-muted">Email Address</label>
                <h6>{admin.email}</h6>
              </div>

              <div className="mb-3">
                <label className="text-muted">Role</label>
                <h6>{admin.role}</h6>
              </div>

            </div>
          </div>
        )}

        {/* Change Password */}
        <div
          className="card border-0 shadow-sm mt-4 mb-4"
          style={{ width: '100%', maxWidth: '450px' }}
        >
          <div className="card-body p-4">

            <h5 className="fw-bold mb-3">🔐 Change Password</h5>

            {passwordMessage && (
              <div className="alert alert-success">
                {passwordMessage}
                <br />
                Redirecting to login...
              </div>
            )}

            {passwordError && (
              <div className="alert alert-danger">
                {passwordError}
              </div>
            )}

            <form onSubmit={handleChangePassword}>

              <div className="mb-3">
                <label className="form-label">Current Password</label>
                <input
                  type="password"
                  name="current_password"
                  className="form-control"
                  value={passwordData.current_password}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  name="new_password"
                  className="form-control"
                  value={passwordData.new_password}
                  onChange={handlePasswordChange}
                  minLength="8"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm New Password</label>
                <input
                  type="password"
                  name="confirm_password"
                  className="form-control"
                  value={passwordData.confirm_password}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={passwordLoading}
              >
                {passwordLoading ? 'Changing Password...' : 'Change Password'}
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Profile