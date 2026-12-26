const Dashboard = () => {
  const storedUser = sessionStorage.getItem('authUser')
  const user = storedUser ? JSON.parse(storedUser) : null

  const logout = () => {
    sessionStorage.removeItem('authUser')
    window.history.pushState({}, '', '/login')
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand-mark">N</div>
        <nav>
          <button className="nav-item active" type="button">Overview</button>
          <button className="nav-item" type="button">Projects</button>
          <button className="nav-item" type="button">Activity</button>
        </nav>
        <button className="logout-button" type="button" onClick={logout}>Log out</button>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h1>Welcome back, {user?.username || 'there'}.</h1>
          </div>
          <div className="avatar">{(user?.username || 'U').charAt(0).toUpperCase()}</div>
        </header>

        <div className="stats-grid">
          <article className="stat-card"><span>Projects</span><strong>12</strong><small>2 added this month</small></article>
          <article className="stat-card"><span>Tasks</span><strong>28</strong><small>8 due this week</small></article>
          <article className="stat-card"><span>Completed</span><strong>84%</strong><small>+6% from last month</small></article>
        </div>

        <div className="dashboard-grid">
          <section className="panel">
            <div className="panel-heading"><h2>Recent projects</h2><button type="button">View all</button></div>
            <div className="project-row"><div className="project-icon purple">A</div><div><strong>Analytics redesign</strong><small>Updated today</small></div><span className="status">On track</span></div>
            <div className="project-row"><div className="project-icon orange">M</div><div><strong>Mobile experience</strong><small>Updated yesterday</small></div><span className="status">In review</span></div>
            <div className="project-row"><div className="project-icon blue">W</div><div><strong>Website refresh</strong><small>Updated 3 days ago</small></div><span className="status">Planning</span></div>
          </section>

          <section className="panel account-panel">
            <h2>Account</h2>
            <div className="account-avatar">{(user?.username || 'U').charAt(0).toUpperCase()}</div>
            <strong>{user?.username || 'User'}</strong>
            <span>{user?.useremail || ''}</span>
          </section>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
