import { useEffect, useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import API from '../services/api'

function Dashboard() {
  const navigate = useNavigate()

  const [employees, setEmployees] = useState([])
  const [admin, setAdmin] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const employeeResponse = await API.get('/employees/')
      setEmployees(employeeResponse.data)

      const adminResponse = await API.get('/auth/me')
      setAdmin(adminResponse.data)

    } catch (err) {
      setError('Unable to load dashboard data')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/')
  }

  const departments = [
    ...new Set(employees.map(emp => emp.edept))
  ]

  const recentEmployees = [...employees]
    .sort((a, b) => b.eid - a.eid)
    .slice(0, 5)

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
          style={({ isActive }) => ({
            backgroundColor: isActive ? '#2563eb' : 'transparent'
          })}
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
      <div className="flex-grow-1 p-4">

        <div className="mb-4">
          <h2 className="fw-bold">Dashboard</h2>
          <p className="text-muted">
            Welcome to Employee Management System
          </p>
        </div>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {/* Summary Cards */}
        <div className="row g-4 mb-4">

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-3">
              <h6 className="text-muted">Total Employees</h6>
              <h2 className="fw-bold text-primary">
                {employees.length}
              </h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-3">
              <h6 className="text-muted">Total Departments</h6>
              <h2 className="fw-bold text-success">
                {departments.length}
              </h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-3">
              <h6 className="text-muted">Logged-in Admin</h6>
              <h5 className="fw-bold text-warning mt-2">
                {admin?.username || 'Admin'}
              </h5>
            </div>
          </div>

        </div>

        {/* Recent Employees */}
        <div className="card border-0 shadow-sm">
          <div className="card-body">

            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">
                Recent Employees
              </h5>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => navigate('/employees')}
              >
                View All
              </button>
            </div>

            <div className="table-responsive">
              <table className="table table-hover table-bordered text-center">

                <thead className="table-primary">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Salary</th>
                  </tr>
                </thead>

                <tbody>
                  {recentEmployees.length > 0 ? (
                    recentEmployees.map(emp => (
                      <tr key={emp.eid}>
                        <td>{emp.eid}</td>
                        <td>{emp.ename}</td>
                        <td>{emp.edept}</td>
                        <td>₹{emp.esalary}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">No employees found</td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard