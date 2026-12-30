import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'

function EmployeeDashboard() {
  const navigate = useNavigate()

  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await API.get('/employees/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        setEmployee(response.data)
      } catch (err) {
        setError(
          err.response?.data?.detail || 'Unable to load employee details'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEmployee()
  }, [token])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/')
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh', background: '#f4f6f9' }}>

      {/* SIDEBAR */}
      <div
        className="text-white d-flex flex-column p-3"
        style={{
          width: '250px',
          minHeight: '100vh',
          background: '#172554',
        }}
      >
        <h4 className="text-center fw-bold py-3 border-bottom">
          EMPLOYEE MS
        </h4>

        <div className="text-center py-4">
          <div
            className="rounded-circle bg-white text-primary mx-auto d-flex align-items-center justify-content-center fw-bold"
            style={{ width: '65px', height: '65px', fontSize: '25px' }}
          >
            {employee?.ename?.charAt(0)?.toUpperCase() || 'E'}
          </div>

          <h6 className="mt-3 mb-1">
            {employee?.ename || 'Employee'}
          </h6>

          <small className="text-light">Employee</small>
        </div>

        <hr />

        <ul className="nav nav-pills flex-column gap-2">

          <li className="nav-item">
            <Link
              to="/employee-dashboard"
              className="nav-link active text-white"
              style={{ background: '#2563eb' }}
            >
              <i className="bi bi-speedometer2 me-2"></i>
              Dashboard
            </Link>
          </li>

          <li className="nav-item">
            <Link
  to="/employee-profile"
  className="nav-link text-white"
>
  <i className="bi bi-person me-2"></i>
  My Profile
</Link>
          </li>

        </ul>

        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="btn btn-danger w-100"
          >
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-grow-1">

        {/* TOP NAVBAR */}
        <nav className="navbar bg-white shadow-sm px-4 py-3">
          <h5 className="mb-0 fw-bold">Employee Dashboard</h5>

          <span className="text-muted">
            <i className="bi bi-person-circle me-2"></i>
            Employee Panel
          </span>
        </nav>

        <div className="container-fluid p-4">

          {/* WELCOME SECTION */}
          <div
            className="p-4 rounded-3 text-white mb-4 shadow-sm"
            style={{
              background: 'linear-gradient(120deg, #1e3a8a, #2563eb)',
            }}
          >
            <h3 className="fw-bold">
              Welcome, {employee?.ename || 'Employee'}!
            </h3>

            <p className="mb-0">
              Welcome to your Employee Management Dashboard.
            </p>
          </div>

          {loading && (
            <div className="text-center p-5">
              <div className="spinner-border text-primary"></div>
              <p className="mt-2">Loading employee details...</p>
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {!loading && employee && (
            <>
              {/* DASHBOARD CARDS */}
              <div className="row g-4 mb-4">

                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-primary text-white rounded p-3 me-3">
                        <i className="bi bi-person-badge fs-3"></i>
                      </div>

                      <div>
                        <h6 className="text-muted mb-1">Employee ID</h6>
                        <h4 className="fw-bold mb-0">
                          {employee.eid}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-success text-white rounded p-3 me-3">
                        <i className="bi bi-building fs-3"></i>
                      </div>

                      <div>
                        <h6 className="text-muted mb-1">Department</h6>
                        <h4 className="fw-bold mb-0">
                          {employee.edept}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-3">
                    <div className="d-flex align-items-center">
                      <div className="bg-warning text-white rounded p-3 me-3">
                        <i className="bi bi-currency-rupee fs-3"></i>
                      </div>

                      <div>
                        <h6 className="text-muted mb-1">Salary</h6>
                        <h4 className="fw-bold mb-0">
                          ₹{Number(employee.esalary).toLocaleString('en-IN')}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* PROFILE DETAILS */}
              <div className="card border-0 shadow-sm" id="profile">

                <div className="card-header bg-white p-3">
                  <h5 className="fw-bold mb-0">
                    <i className="bi bi-person-lines-fill me-2 text-primary"></i>
                    My Profile Details
                  </h5>
                </div>

                <div className="card-body p-4">

                  <div className="row g-4">

                    <div className="col-md-6">
                      <label className="text-muted">Employee Name</label>
                      <h6 className="fw-bold mt-1">{employee.ename}</h6>
                    </div>

                    <div className="col-md-6">
                      <label className="text-muted">Employee ID</label>
                      <h6 className="fw-bold mt-1">{employee.eid}</h6>
                    </div>

                    <div className="col-md-6">
                      <label className="text-muted">Department</label>
                      <h6 className="fw-bold mt-1">{employee.edept}</h6>
                    </div>

                    <div className="col-md-6">
                      <label className="text-muted">Phone Number</label>
                      <h6 className="fw-bold mt-1">{employee.ephone}</h6>
                    </div>

                    <div className="col-md-6">
                      <label className="text-muted">Salary</label>
                      <h6 className="fw-bold mt-1">
                        ₹{Number(employee.esalary).toLocaleString('en-IN')}
                      </h6>
                    </div>

                    <div className="col-md-6">
                      <label className="text-muted">Account Role</label>
                      <h6 className="fw-bold mt-1">
                        <span className="badge bg-success">Employee</span>
                      </h6>
                    </div>

                  </div>

                </div>
              </div>
            </>
          )}

          <p className="text-center text-muted mt-4">
            © 2026 Employee Management System
          </p>

        </div>
      </div>
    </div>
  )
}

export default EmployeeDashboard