import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'
import Navbar from '../Navbar'
import Footer from '../Footer'

function ForgotPassword() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [step, setStep] = useState(1)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Step 1: Send OTP
  const handleSendOTP = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')
    setLoading(true)

    try {
      const response = await API.post('/auth/forgot-password', {
        email,
      })

      setMessage(response.data.message || 'OTP sent successfully. Please check your email.')
      setStep(2)

    } catch (err) {
      setError(err.response?.data?.detail || 'Unable to send OTP')
    } finally {
      setLoading(false)
    }
  }

  // Step 2: Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')
    setLoading(true)

    try {
      const response = await API.post('/auth/verify-reset-otp', {
        email,
        otp,
      })

      setMessage(response.data.message || 'OTP verified successfully')
      setStep(3)

    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid OTP')
    } finally {
      setLoading(false)
    }
  }

  // Step 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      const response = await API.post('/auth/reset-password', {
        email,
        otp,
        new_password: newPassword,
        confirm_password: confirmPassword,
      })

      setMessage(response.data.message || 'Password reset successfully!')

      setTimeout(() => {
        navigate('/')
      }, 2000)

    } catch (err) {
      setError(err.response?.data?.detail || 'Password reset failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">

      <Navbar />

      <main className="flex-grow-1 d-flex justify-content-center align-items-center py-5">

        <div className="card shadow border-0 p-4" style={{ width: '420px' }}>

          <h2 className="text-center mb-2">
            Forgot Password
          </h2>

          <p className="text-center text-muted mb-4">
            {step === 1 && 'Enter your registered email address'}
            {step === 2 && 'Enter the OTP sent to your email'}
            {step === 3 && 'Create your new password'}
          </p>

          {/* Step Indicator */}
          <div className="d-flex justify-content-between mb-4 text-center">

            <div className={step >= 1 ? 'text-primary fw-bold' : 'text-muted'}>
              1. Email
            </div>

            <div className={step >= 2 ? 'text-primary fw-bold' : 'text-muted'}>
              2. OTP
            </div>

            <div className={step >= 3 ? 'text-primary fw-bold' : 'text-muted'}>
              3. Password
            </div>

          </div>

          {message && (
            <div className="alert alert-success">
              {message}
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {/* STEP 1: EMAIL */}
          {step === 1 && (

            <form onSubmit={handleSendOTP}>

              <div className="mb-3">
                <label className="form-label">Registered Email</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </button>

            </form>

          )}

          {/* STEP 2: OTP */}
          {step === 2 && (

            <form onSubmit={handleVerifyOTP}>

              <div className="mb-3">
                <label className="form-label">Enter 6-Digit OTP</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 6)
                    setOtp(value)
                  }}
                  maxLength={6}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading || otp.length !== 6}
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>

              <button
                type="button"
                className="btn btn-link w-100 mt-2"
                onClick={() => {
                  setStep(1)
                  setOtp('')
                  setError('')
                  setMessage('')
                }}
              >
                Change Email
              </button>

            </form>

          )}

          {/* STEP 3: NEW PASSWORD */}
          {step === 3 && (

            <form onSubmit={handleResetPassword}>

              <div className="mb-3">
                <label className="form-label">New Password</label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm Password</label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={loading}
              >
                {loading ? 'Resetting Password...' : 'Reset Password'}
              </button>

            </form>

          )}

          <div className="text-center mt-4">
            <Link to="/" className="text-decoration-none">
              Back to Login
            </Link>
          </div>

        </div>

      </main>

      <Footer />

    </div>
  )
}

export default ForgotPassword