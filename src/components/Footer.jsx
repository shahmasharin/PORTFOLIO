import { useLocation } from 'react-router-dom'
import { email } from '../contact.js'
import Details from './Details.jsx'

export default function Footer() {
  // The Contact page already has all of this, so it only gets the last line.
  if (useLocation().pathname === '/contact') {
    return <footer className="footer-line"><p>Shahma Sharin, 2026</p></footer>
  }

  return (
    <footer className="footer band">
      <div className="footer-main">
        <div>
          <h2>Looking for a full stack developer?</h2>
          <p>I’d love to hear about the role, your team or what you’re building.</p>
          <a className="button" href={`mailto:${email}`}>Send me an email</a>
        </div>
        <Details />
      </div>
      <p className="colophon">Shahma Sharin, 2026</p>
    </footer>
  )
}
