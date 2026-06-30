import { Link } from 'react-router-dom'
import './NotFound.scss'

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Lost in space. This page doesn't exist.</p>
      <Link className="btn" to="/">
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
