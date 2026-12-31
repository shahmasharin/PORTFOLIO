import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="missing">
      <h1>This page doesn’t exist.</h1>
      <Link className="button" to="/">Go to the home page</Link>
    </main>
  )
}
