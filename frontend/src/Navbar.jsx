import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  const linkStyle = (path) => ({
    color: 'white',
    textDecoration: 'none',
    fontWeight: location.pathname === path ? 'bold' : 'normal',
    borderBottom: location.pathname === path ? '2px solid white' : 'none',
    paddingBottom: '6px'
  })

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{ backgroundColor: '#172554' }}
    >
      <div className="container-fluid px-4">

        <Link
          to="/"
          className="navbar-brand fw-bold fs-4"
        >
          EMPLOYEE MS
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="mainNavbar"
        >
          <ul className="navbar-nav ms-auto gap-lg-4 align-items-lg-center">

            <li className="nav-item">
              <Link to="/" style={linkStyle('/')}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/about" style={linkStyle('/about')}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/register" style={linkStyle('/register')}>
                Employee Registration
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/" style={linkStyle('/')}>
                Login
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar