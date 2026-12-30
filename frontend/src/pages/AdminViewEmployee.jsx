import { useEffect, useState } from 'react'
import { useParams, useNavigate, NavLink } from 'react-router-dom'
import API from '../services/api'

function AdminViewEmployee() {
  const { eid } = useParams()
  const navigate = useNavigate()

  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchEmployee()
  }, [eid])

  const fetchEmployee = async () => {
    try {
      const response = await API.get(`/employees/${eid}`)
      setEmployee(response.data)
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Unable to load employee details'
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
          style={{ backgroundColor: '#2563eb' }}
        >
          👥 Employees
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
      <div className="flex-grow-1 p-4">

        <h2 className="fw-bold">Employee Details</h2>

        <p className="text-muted">
          View complete employee information
        </p>

        {loading && (
          <div className="text-center mt-5">
            <div className="spinner-border text-primary"></div>
          </div>
        )}

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        {employee && (
          <div
            className="card border-0 shadow-sm mt-4 mx-auto"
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
                  {employee.ename?.charAt(0).toUpperCase()}
                </div>

                <h4 className="fw-bold mt-3">
                  {employee.ename}
                </h4>

                <span className="badge bg-success">
                  Employee
                </span>

              </div>

              <hr />

              <div className="mb-3">
                <label className="text-muted">Employee ID</label>
                <h6>{employee.eid}</h6>
              </div>

              <div className="mb-3">
                <label className="text-muted">Employee Name</label>
                <h6>{employee.ename}</h6>
              </div>

              <div className="mb-3">
                <label className="text-muted">Department</label>
                <h6>{employee.edept}</h6>
              </div>

              <div className="mb-3">
                <label className="text-muted">Phone Number</label>
                <h6>{employee.ephone}</h6>
              </div>

              <div className="mb-3">
                <label className="text-muted">Monthly Salary</label>
                <h6>
                  ₹{Number(employee.esalary).toLocaleString('en-IN')}
                </h6>
              </div>

              <hr />

              <button
                className="btn btn-primary w-100"
                onClick={() => navigate('/employees')}
              >
                Back to Employees
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminViewEmployee