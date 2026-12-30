import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'
import Navbar from '../Navbar'
import Footer from '../Footer'

function Login() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('admin')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await API.post('/auth/login', {
        username,
        password,
        role,
      })

      localStorage.setItem('token', response.data.access_token)
      localStorage.setItem('role', role)

      if (role === 'admin') {
        navigate('/dashboard')
      } else {
        navigate('/employee-dashboard')
      }

    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">

      <Navbar />

      <main className="flex-grow-1 d-flex justify-content-center align-items-center py-5">

        <div className="card shadow border-0 p-4" style={{ width: '400px' }}>

          <h2 className="text-center mb-2">Employee Management</h2>

          <p className="text-center text-muted mb-4">
            Role-Based Login
          </p>

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          <form onSubmit={handleLogin} autoComplete="off">

            <div className="mb-3">
              <label className="form-label">Username</label>

              <input
                type="text"
                name="login_username"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                autoComplete="off"
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Password</label>

              <input
                type="password"
                name="login_password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="new-password"
                required
              />
            </div>

            <div className="text-end mb-3">
              <Link
                to="/forgot-password"
                className="text-decoration-none small"
              >
                Forgot Password?
              </Link>
            </div>

            <div className="mb-4">
              <label className="form-label">Login As</label>

              <select
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="admin">Admin</option>
                <option value="employee">Employee</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

          </form>

        </div>

      </main>

      <Footer />

    </div>
  )
}

export default Login