import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { mailto } from '../contact.js'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/work', 'Work'],
  ['/contact', 'Contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const { pathname } = useLocation()
  const close = () => setOpen(false)

  useEffect(close, [pathname])

  // While the phone menu is open, the page behind it can't scroll or take focus.
  useEffect(() => {
    if (!open) return
    const behind = document.querySelectorAll('main, footer')
    const wide = window.matchMedia('(min-width: 701px)')
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }
    behind.forEach((el) => { el.inert = true })
    document.documentElement.classList.add('menu-open')
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      behind.forEach((el) => { el.inert = false })
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className={open ? 'header open' : 'header'}>
      <div className="bar">
        <Link to="/" onClick={close}>Shahma Sharin</Link>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
          <span className="burger" aria-hidden="true" />
        </button>
      </div>
      <nav id="menu" aria-label="Main">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end onClick={close}>{label}</NavLink>
        ))}
        <a className="menu-email" href={mailto('Hello from your portfolio')}>Send me an email</a>
      </nav>
    </header>
  )
}
