import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'

import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'
import AddEmployee from './pages/AddEmployee'
import EditEmployee from './pages/EditEmployee'
import Profile from './pages/Profile'
import EmployeeDashboard from './pages/EmployeeDashboard'
import EmployeeProfile from './pages/Employeeprofile'
import About from './pages/About'
import AddAdmin from './pages/AddAdmin'
import AdminViewEmployee from './pages/AdminViewEmployee'


// Protected Route
function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')

  if (!token) {
    return <Navigate to="/" replace />
  }

  if (role !== allowedRole) {
    return role === 'admin'
      ? <Navigate to="/dashboard" replace />
      : <Navigate to="/employee-dashboard" replace />
  }

  return children
}


function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Admin Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employees"
        element={
          <ProtectedRoute allowedRole="admin">
            <Employees />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-employee"
        element={
          <ProtectedRoute allowedRole="admin">
            <AddEmployee />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-admin"
        element={
          <ProtectedRoute allowedRole="admin">
            <AddAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-employee/:eid"
        element={
          <ProtectedRoute allowedRole="admin">
            <EditEmployee />
          </ProtectedRoute>
        }
      />

      <Route
        path="/view-employee/:eid"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminViewEmployee />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRole="admin">
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Employee Routes */}
      <Route
        path="/employee-dashboard"
        element={
          <ProtectedRoute allowedRole="employee">
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employee-profile"
        element={
          <ProtectedRoute allowedRole="employee">
            <EmployeeProfile />
          </ProtectedRoute>
        }
      />

      {/* Default Route */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  )
}

export default App