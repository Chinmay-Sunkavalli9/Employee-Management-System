
import { useEffect, useState } from 'react'
import { useNavigate, useParams, NavLink } from 'react-router-dom'
import API from '../services/api'

function EditEmployee() {
  const { eid } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    ename: '',
    edept: '',
    esalary: '',
    ephone: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchEmployee()
  }, [eid])

  const fetchEmployee = async () => {
    try {
      const token = localStorage.getItem('token')

      const response = await API.get(`/employees/${eid}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setFormData({
        ename: response.data.ename,
        edept: response.data.edept,
        esalary: response.data.esalary,
        ephone: String(response.data.ephone || ''),
      })
    } catch (err) {
      setError('Unable to load employee details')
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
      [name]: value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!/^[0-9]{10}$/.test(formData.ephone)) {
      setError('Phone number must contain exactly 10 digits')
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem('token')

      await API.put(
        `/employees/${eid}`,
        {
          ...formData,
          esalary: Number(formData.esalary),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      alert('Employee updated successfully!')
      navigate('/employees')
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Unable to update employee'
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
          style={{ backgroundColor: '#2563eb' }}
        >
          👥 Employees
        </NavLink>

        <hr />

        <button
          className="btn btn-danger w-100 mt-3"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="flex-grow-1 p-4">

        <h2 className="fw-bold">Edit Employee</h2>
        <p className="text-muted">Update employee details</p>

        <div className="card border-0 shadow-sm mt-4">
          <div className="card-body p-4">

            {error && (
              <div className="alert alert-danger">{error}</div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Employee Name</label>
                <input
                  type="text"
                  name="ename"
                  className="form-control"
                  value={formData.ename}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Department</label>
                <input
                  type="text"
                  name="edept"
                  className="form-control"
                  value={formData.edept}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Salary</label>
                <input
                  type="number"
                  name="esalary"
                  className="form-control"
                  min="0"
                  value={formData.esalary}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="ephone"
                  className="form-control"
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
              </div>

              <button
                type="submit"
                className="btn btn-primary me-2"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Employee'}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/employees')}
              >
                Cancel
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditEmployee
