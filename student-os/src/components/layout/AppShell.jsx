import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'

const navItems = [
  { key: 'overview', label: 'Overview' },
  { key: 'tasks', label: 'Assignments' },
  { key: 'sessions', label: 'Study Sessions' },
  { key: 'resources', label: 'Resource Vault' },
]

export function AppShell({ activeView, setActiveView, children }) {
  const { user, signOut } = useAuth()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="logo-mark">Student OS</p>
          <p className="sidebar-copy">A focused academic control center for deadlines, sessions, and resources.</p>
        </div>

        <nav className="side-nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={activeView === item.key ? 'nav-chip active' : 'nav-chip'}
              onClick={() => setActiveView(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div>
            <strong>{user?.fullName}</strong>
            <p>{user?.email}</p>
          </div>
          <button type="button" className="ghost-button" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <main className="app-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Batch 2029 End-Term Project</p>
            <h1>Student OS</h1>
          </div>
          <NavLink to="/" className="ghost-link">
            View landing page
          </NavLink>
        </header>
        {children}
      </main>
    </div>
  )
}
