import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-hero">
        <div>
          <p className="eyebrow">React End-Term Project</p>
          <h1>Student OS</h1>
          <p className="landing-copy">
            A production-style academic operating system for students who need one place to manage assignments, study
            sessions, and learning resources without juggling multiple disconnected apps.
          </p>
          <div className="landing-actions">
            <Link className="primary-link" to="/auth">
              Launch app
            </Link>
            <a className="ghost-link" href="#features">
              Explore features
            </a>
          </div>
        </div>

        <div className="hero-preview">
          <div className="preview-card">
            <span>Problem</span>
            <strong>Students lose context across deadlines, notes, and study plans.</strong>
          </div>
          <div className="preview-card">
            <span>Solution</span>
            <strong>One dashboard for assignments, study momentum, and reusable resources.</strong>
          </div>
          <div className="preview-card">
            <span>Stack</span>
            <strong>React, React Router, Context API, Supabase-ready services, responsive UI.</strong>
          </div>
        </div>
      </header>

      <section id="features" className="landing-grid">
        <article className="landing-panel">
          <h2>Assignments Dashboard</h2>
          <p>Track deadlines, status, and priority with persistent CRUD and deadline-focused grouping.</p>
        </article>
        <article className="landing-panel">
          <h2>Study Session Planner</h2>
          <p>Log focused learning sessions with duration and energy level to build consistency over time.</p>
        </article>
        <article className="landing-panel">
          <h2>Resource Vault</h2>
          <p>Save notes, links, videos, and references with summaries so revision material stays searchable.</p>
        </article>
      </section>
    </div>
  )
}

export default LandingPage
