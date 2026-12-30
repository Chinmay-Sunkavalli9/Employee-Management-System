import Navbar from '../Navbar'
import Footer from '../Footer'

function About() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">

      <Navbar />

      <main className="flex-grow-1">

        <div className="container py-5">

          <div className="text-center mb-5">
            <h2 className="fw-bold">About Employee Management System</h2>
            <p className="text-muted mt-3">
              A simple and efficient system to manage employee information.
            </p>
          </div>

          <div className="card shadow-sm border-0 p-4 mb-4">
            <h4 className="fw-bold mb-3">About Our System</h4>
            <p className="text-muted mb-0">
              Employee Management System is designed to manage employee
              details and simplify employee-related operations.
              It provides separate access for administrators and employees
              through secure login functionality.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 p-4 text-center">
                <h5 className="fw-bold">Admin Management</h5>
                <p className="text-muted mb-0">
                  Admin can add, view, update and delete employee details.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 p-4 text-center">
                <h5 className="fw-bold">Employee Dashboard</h5>
                <p className="text-muted mb-0">
                  Employees can view their personal and professional details.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 p-4 text-center">
                <h5 className="fw-bold">Secure Login</h5>
                <p className="text-muted mb-0">
                  Separate role-based login for administrators and employees.
                </p>
              </div>
            </div>

          </div>

        </div>

      </main>

      <Footer />

    </div>
  )
}

export default About