import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="center-page">
      <div className="empty-state">
        <h2>Page not found</h2>
        <p>The page you requested does not exist in Student OS.</p>
        <Link className="primary-link" to="/">
          Go home
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
