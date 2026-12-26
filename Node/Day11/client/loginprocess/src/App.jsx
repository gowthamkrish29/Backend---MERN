import { useEffect, useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import './App.css'

const getPath = () => window.location.pathname

const App = () => {
  const [path, setPath] = useState(getPath())

  useEffect(() => {
    const onPopState = () => setPath(getPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (path === '/dashboard' && !sessionStorage.getItem('authUser')) {
      window.history.replaceState({}, '', '/login')
      setPath('/login')
    }
  }, [path])

  if (path === '/register') return <Register />
  if (path === '/dashboard') return <Dashboard />
  return <Login />
}

export default App
