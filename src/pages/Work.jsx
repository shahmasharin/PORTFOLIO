import Accordion from '../components/Accordion.jsx'
import { LoginPreview, NotesPreview, WeatherPreview } from '../components/Previews.jsx'
import eloria from '../assets/eloria.webp'

const github = 'https://github.com/shahmasharin'

const store = [
  ['For customers', ['Product search with category and brand filters', 'Wishlist, cart and checkout', 'Order history for every account']],
  ['For the store team', ['Product, order and user management', 'A dashboard with store data in charts', 'A separate, protected admin area']],
]

const projects = [
  {
    name: 'Notes app',
    tools: 'React, Tailwind CSS',
    text: 'A place to write, search, colour and archive notes. Everything is saved in the browser, so notes are still there on the next visit.',
    repo: 'Notes_App',
    Preview: NotesPreview,
  },
  {
    name: 'Login system',
    tools: 'React, Context API, Axios',
    text: 'A complete sign-in journey: registration, email verification, password reset and pages that open only after signing in.',
    repo: 'Authentication_System',
    Preview: LoginPreview,
  },
  {
    name: 'Weather dashboard',
    tools: 'HTML, CSS, JavaScript',
    text: 'Search for any city to see its current temperature, humidity and wind, using live weather data.',
    repo: 'Weather_Dashboard',
    Preview: WeatherPreview,
  },
]

const items = projects.map(({ name, tools, text, repo, Preview }) => ({
  name,
  tools,
  content: (
    <div className="project">
      <div className="project-art"><Preview /></div>
      <div className="project-copy">
        <p>{text}</p>
        <a className="button" href={`${github}/${repo}`} target="_blank" rel="noreferrer" aria-label={`View ${name} on GitHub`}>
          View on GitHub
        </a>
      </div>
    </div>
  ),
}))

export default function Work() {
  return (
    <main>
      <section className="work-top">
        <h1>My work</h1>
        <p>Web applications I’ve built, from a complete online store to everyday tools.</p>
        <img src={eloria} width="1594" height="768" alt="ÉLORIA home page with the headline “Find a fragrance that feels right.”" />
      </section>

      <section className="case band">
        <div>
          <h2>ÉLORIA</h2>
          <p className="case-lead">A responsive perfume store that covers the full shopping journey, with an admin panel to run it.</p>
          <p className="meta">React, TanStack Query, React Router, Tailwind CSS</p>
          <a className="button" href={`${github}/Eloria_e-commerce-frontend`} target="_blank" rel="noreferrer" aria-label="View ÉLORIA on GitHub">
            View on GitHub
          </a>
        </div>
        {store.map(([title, list]) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className="lines">{list.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
        ))}
      </section>

      <section className="more band">
        <h2>More projects</h2>
        <Accordion items={items} />
        <div className="more-end">
          <p>The pictures of these three projects are drawn for this site.</p>
          <a className="button outline" href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">See all on GitHub</a>
        </div>
      </section>
    </main>
  )
}
