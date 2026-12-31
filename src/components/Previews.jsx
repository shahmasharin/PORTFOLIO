export function NotesPreview() {
  return (
    <div className="mock notes-mock" aria-hidden="true">
      <span className="search">Search notes</span>
      <div>
        <p style={{ background: '#f6ecdc' }}><strong>Shopping</strong>Coffee, dates, bread</p>
        <p style={{ background: '#6a4430', color: '#f6ecdc' }}><strong>This week</strong>Finish checkout page</p>
        <p style={{ background: '#dcbf98' }}><strong>To read</strong>React Router docs</p>
        <p style={{ background: '#e8d8c0' }}><strong>Ideas</strong>A wishlist you can share</p>
      </div>
    </div>
  )
}

export function LoginPreview() {
  return (
    <div className="mock login-mock" aria-hidden="true">
      <strong>Welcome back</strong>
      <span className="field">you@example.com</span>
      <span className="field">••••••••••</span>
      <span className="submit">Sign in</span>
      <small>Forgot your password?</small>
    </div>
  )
}

export function WeatherPreview() {
  return (
    <div className="mock weather-mock" aria-hidden="true">
      <div>
        <span>Kozhikode</span>
        <strong>29°</strong>
      </div>
      <svg viewBox="0 0 150 110">
        <circle cx="96" cy="42" r="32" fill="#e3b778" />
        <path d="M32 100a24 24 0 0 1 2-48 34 34 0 0 1 64-6 27 27 0 0 1 16 54z" fill="#f6ecdc" />
      </svg>
      <dl>
        <div><dt>Humidity</dt><dd>78%</dd></div>
        <div><dt>Wind</dt><dd>12 km/h</dd></div>
      </dl>
    </div>
  )
}
