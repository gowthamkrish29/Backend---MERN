import { useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/pages'

const navigate = (path) => {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

const Login = () => {
  const [data, setData] = useState({ useremail: '', userpassword: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setData((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.post(`${API_URL}/login`, data)
      sessionStorage.setItem('authUser', JSON.stringify(response.data.checkEmail))
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to connect to the server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="brand-panel">
        <div className="brand-mark">N</div>
        <p className="eyebrow">Welcome back</p>
        <h1>Everything you need, in one place.</h1>
        <p className="brand-copy">Sign in to access your workspace and keep your projects moving forward.</p>
        <div className="brand-orb orb-one" />
        <div className="brand-orb orb-two" />
      </section>

      <section className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="auth-heading">
            <p className="eyebrow">Account access</p>
            <h2>Sign in</h2>
            <p>Enter your details to continue.</p>
          </div>

          {error && <div className="alert" role="alert">{error}</div>}

          <label>
            Email address
            <input type="email" name="useremail" value={data.useremail} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
          </label>

          <label>
            Password
            <input type="password" name="userpassword" value={data.userpassword} onChange={handleChange} placeholder="Enter your password" autoComplete="current-password" required />
          </label>

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          <p className="switch-copy">New here? <button className="link-button" type="button" onClick={() => navigate('/register')}>Create an account</button></p>
        </form>
      </section>
    </main>
  )
}

export default Login
