import { useEffect, useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import API from '../services/api'

function Employees() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  const navigate = useNavigate()

  const employeesPerPage = 5

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      const response = await API.get('/employees/')
      setEmployees(response.data)
      setError('')
    } catch (err) {
      setError('Unable to load employees')
    } finally {
      setLoading(false)
    }
  }

  // Search Employees
  const filteredEmployees = employees.filter((emp) =>
    (emp.ename || '').toLowerCase().includes(search.toLowerCase()) ||
    (emp.edept || '').toLowerCase().includes(search.toLowerCase())
  )

  // Pagination
  const totalPages = Math.ceil(
    filteredEmployees.length / employeesPerPage
  )

  const indexOfLastEmployee = currentPage * employeesPerPage
  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage

  const currentEmployees = filteredEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  )

  // Reset page when searching
  const handleSearch = (e) => {
    setSearch(e.target.value)
    setCurrentPage(1)
  }

  // Delete Employee
  const handleDelete = async (eid) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmDelete) return

    try {
      await API.delete(`/employees/${eid}`)

      await fetchEmployees()
      alert('Employee deleted successfully')
    } catch (err) {
      alert('Unable to delete employee')
    }
  }

  // Logout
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

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">Employees</h2>
            <p className="text-muted">
              Manage all employee records
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => navigate('/add-employee')}
          >
            + Add Employee
          </button>
        </div>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {/* Employee Table */}
        <div className="card border-0 shadow-sm">
          <div className="card-body">

            {/* Search Box */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search by employee name or department..."
                value={search}
                onChange={handleSearch}
              />
            </div>

            <div className="table-responsive">
              <table className="table table-hover table-bordered text-center">

                <thead className="table-primary">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6">Loading employees...</td>
                    </tr>
                  ) : currentEmployees.length > 0 ? (
                    currentEmployees.map((emp) => (
                      <tr key={emp.eid}>
                        <td>{emp.eid}</td>
                        <td>{emp.ename}</td>
                        <td>{emp.edept}</td>
                        <td>₹{emp.esalary}</td>
                        <td>{emp.ephone}</td>

                        <td>
                          <button
                            className="btn btn-sm btn-info text-white me-2"
                            onClick={() =>
                              navigate(`/view-employee/${emp.eid}`)
                            }
                          >
                            View
                          </button>

                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() =>
                              navigate(`/edit-employee/${emp.eid}`)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(emp.eid)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">No employees found</td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>

            {/* Employee Count */}
            <div className="d-flex justify-content-between align-items-center mt-3">

              <p className="text-muted mb-0">
                Total Employees: {filteredEmployees.length}
              </p>

              {/* Pagination Buttons */}
              {totalPages > 1 && (
                <nav>
                  <ul className="pagination mb-0">

                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                    </li>

                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((page) => (
                      <li
                        key={page}
                        className={`page-item ${currentPage === page ? 'active' : ''}`}
                      >
                        <button
                          className="page-link"
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      </li>
                    ))}

                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </button>
                    </li>

                  </ul>
                </nav>
              )}

            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Employees