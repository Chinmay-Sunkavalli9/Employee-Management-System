import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function EmployeeProfile() {
  const navigate = useNavigate()

  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    ename: '',
    ephone: ''
  })

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  })

  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token')

      const response = await API.get('/employees/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setEmployee(response.data)

      setFormData({
        ename: response.data.ename,
        ephone: String(response.data.ephone || '')
      })

    } catch (err) {
      setError(err.response?.data?.detail || 'Unable to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'ephone') {
      if (!/^[0-9]*$/.test(value) || value.length > 10) {
        return
      }
    }

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleEdit = () => {
    setFormData({
      ename: employee.ename,
      ephone: String(employee.ephone || '')
    })
    setError('')
    setSuccess('')
    setIsEditing(true)
  }

  const handleCancel = () => {
    setFormData({
      ename: employee.ename,
      ephone: String(employee.ephone || '')
    })
    setError('')
    setIsEditing(false)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!/^[0-9]{10}$/.test(formData.ephone)) {
      setError('Phone number must contain exactly 10 digits')
      return
    }

    setSaving(true)

    try {
      const token = localStorage.getItem('token')

      const response = await API.put('/employees/me', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setEmployee(response.data)

      setFormData({
        ename: response.data.ename,
        ephone: String(response.data.ephone || '')
      })

      setIsEditing(false)
      setSuccess('Profile updated successfully!')

    } catch (err) {
      setError(err.response?.data?.detail || 'Unable to update profile')
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordInput = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    })
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()

    setPasswordError('')
    setPasswordSuccess('')

    if (passwordData.new_password.length < 8) {
      setPasswordError('Password must contain at least 8 characters')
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

      setPasswordSuccess(response.data.message)

      setPasswordData({
        current_password: '',
        new_password: '',
        confirm_password: ''
      })

      setTimeout(() => {
        localStorage.removeItem('token')
        localStorage.removeItem('role')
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

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/')
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh', background: '#f4f6f9' }}>

      <div
        className="text-white p-3 d-flex flex-column"
        style={{ width: '250px', background: '#172554' }}
      >

        <h4 className="text-center py-3 border-bottom">EMPLOYEE MS</h4>

        <div className="nav flex-column gap-2 mt-4">

          <Link to="/employee-dashboard" className="nav-link text-white">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </Link>

          <Link
            to="/employee-profile"
            className="nav-link active text-white"
            style={{ background: '#2563eb' }}
          >
            <i className="bi bi-person me-2"></i>
            My Profile
          </Link>

        </div>

        <button onClick={logout} className="btn btn-danger mt-auto">
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>

      </div>

      <div className="flex-grow-1">

        <nav className="navbar bg-white shadow-sm px-4 py-3">
          <h5 className="fw-bold mb-0">My Profile</h5>
          <span className="text-muted">Employee Panel</span>
        </nav>

        <div className="container-fluid p-4">

          {loading && (
            <div className="text-center mt-5">
              <div className="spinner-border text-primary"></div>
            </div>
          )}

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          {success && (
            <div className="alert alert-success">{success}</div>
          )}

          {employee && (
            <>
              {/* Employee Profile */}
              <div className="card border-0 shadow-sm">

                <div className="card-header bg-white p-4">

                  <div className="d-flex align-items-center">

                    <div
                      className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center me-3"
                      style={{ width: '75px', height: '75px', fontSize: '30px' }}
                    >
                      {employee.ename.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h4 className="fw-bold mb-1">{employee.ename}</h4>
                      <span className="badge bg-success">Employee</span>
                    </div>

                  </div>

                </div>

                <div className="card-body p-4">

                  <div className="d-flex justify-content-between align-items-center mb-4">

                    <h5 className="fw-bold mb-0">Personal Information</h5>

                    {!isEditing && (
                      <button
                        className="btn btn-primary"
                        onClick={handleEdit}
                      >
                        <i className="bi bi-pencil-square me-2"></i>
                        Edit Profile
                      </button>
                    )}

                  </div>

                  <form onSubmit={handleSave}>

                    <div className="row g-4">

                      <div className="col-md-6">
                        <label className="text-muted">Employee ID</label>
                        <h6 className="fw-bold mt-2">{employee.eid}</h6>
                      </div>

                      <div className="col-md-6">
                        <label className="text-muted">Employee Name</label>

                        {isEditing ? (
                          <input
                            type="text"
                            name="ename"
                            className="form-control mt-2"
                            value={formData.ename}
                            onChange={handleChange}
                            required
                          />
                        ) : (
                          <h6 className="fw-bold mt-2">{employee.ename}</h6>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="text-muted">Department</label>
                        <h6 className="fw-bold mt-2">{employee.edept}</h6>
                      </div>

                      <div className="col-md-6">
                        <label className="text-muted">Phone Number</label>

                        {isEditing ? (
                          <>
                            <input
                              type="tel"
                              name="ephone"
                              className="form-control mt-2"
                              placeholder="Enter 10 digit phone number"
                              value={formData.ephone}
                              onChange={handleChange}
                              maxLength="10"
                              inputMode="numeric"
                              pattern="[0-9]{10}"
                              title="Phone number must contain exactly 10 digits"
                              required
                            />
                            <small className="text-muted">
                              Enter exactly 10 digits.
                            </small>
                          </>
                        ) : (
                          <h6 className="fw-bold mt-2">{employee.ephone}</h6>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="text-muted">Monthly Salary</label>
                        <h6 className="fw-bold mt-2">
                          ₹{Number(employee.esalary).toLocaleString('en-IN')}
                        </h6>
                      </div>

                    </div>

                    <hr className="my-4" />

                    {isEditing ? (
                      <div className="d-flex gap-2">

                        <button
                          type="submit"
                          className="btn btn-success"
                          disabled={saving}
                        >
                          {saving ? 'Saving...' : 'Save Changes'}
                        </button>

                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={handleCancel}
                          disabled={saving}
                        >
                          Cancel
                        </button>

                      </div>
                    ) : (
                      <Link to="/employee-dashboard" className="btn btn-primary">
                        Back to Dashboard
                      </Link>
                    )}

                  </form>

                </div>
              </div>

              {/* Change Password */}
              <div className="card border-0 shadow-sm mt-4">

                <div className="card-body p-4">

                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-shield-lock me-2"></i>
                    Change Password
                  </h5>

                  <p className="text-muted">
                    Update the password provided by your Admin.
                  </p>

                  {passwordError && (
                    <div className="alert alert-danger">
                      {passwordError}
                    </div>
                  )}

                  {passwordSuccess && (
                    <div className="alert alert-success">
                      {passwordSuccess}
                      <br />
                      Redirecting to login...
                    </div>
                  )}

                  <form onSubmit={handleChangePassword}>

                    <div className="row g-3">

                      <div className="col-md-4">
                        <label className="form-label">Current Password</label>
                        <input
                          type="password"
                          name="current_password"
                          className="form-control"
                          value={passwordData.current_password}
                          onChange={handlePasswordInput}
                          required
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">New Password</label>
                        <input
                          type="password"
                          name="new_password"
                          className="form-control"
                          value={passwordData.new_password}
                          onChange={handlePasswordInput}
                          minLength="8"
                          required
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">Confirm New Password</label>
                        <input
                          type="password"
                          name="confirm_password"
                          className="form-control"
                          value={passwordData.confirm_password}
                          onChange={handlePasswordInput}
                          required
                        />
                      </div>

                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary mt-4"
                      disabled={passwordLoading}
                    >
                      {passwordLoading ? 'Changing Password...' : 'Change Password'}
                    </button>

                  </form>

                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  )
}

export default EmployeeProfile