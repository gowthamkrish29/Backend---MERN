import { useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/pages'

const navigate = (path) => {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

const Register = () => {
  const [data, setData] = useState({ username: '', useremail: '', userpassword: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setData((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (data.username.trim().length < 2) {
      setError('Name must be at least 2 characters.')
      return
    }
    if (data.userpassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      const response = await axios.post(`${API_URL}/register`, data)
      setSuccess(response.data.message)
      setData({ username: '', useremail: '', userpassword: '' })
      window.setTimeout(() => navigate('/login'), 900)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to connect to the server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="brand-panel register-panel">
        <div className="brand-mark">N</div>
        <p className="eyebrow">Join us today</p>
        <h1>Build better, together.</h1>
        <p className="brand-copy">Create your account and get a focused workspace from day one.</p>
        <div className="brand-orb orb-one" />
        <div className="brand-orb orb-two" />
      </section>

      <section className="auth-panel">
        <form className="auth-card" onSubmit={submit}>
          <div className="auth-heading">
            <p className="eyebrow">Get started</p>
            <h2>Create account</h2>
            <p>It only takes a minute.</p>
          </div>

          {error && <div className="alert" role="alert">{error}</div>}
          {success && <div className="success" role="status">{success}</div>}

          <label>
            Full name
            <input type="text" name="username" value={data.username} onChange={handleChange} placeholder="Your name" autoComplete="name" required minLength={2} />
          </label>

          <label>
            Email address
            <input type="email" name="useremail" value={data.useremail} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
          </label>

          <label>
            Password
            <input type="password" name="userpassword" value={data.userpassword} onChange={handleChange} placeholder="At least 6 characters" autoComplete="new-password" required minLength={6} />
          </label>

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>

          <p className="switch-copy">Already have an account? <button className="link-button" type="button" onClick={() => navigate('/login')}>Sign in</button></p>
        </form>
      </section>
    </main>
  )
}

export default Register
