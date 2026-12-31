import { Link } from 'react-router-dom'
import { LoginPreview, NotesPreview, WeatherPreview } from '../components/Previews.jsx'
import back from '../assets/shahma-back.webp'
import eloria from '../assets/eloria.webp'
import front from '../assets/shahma-front.webp'

const github = 'https://github.com/shahmasharin/'

const projects = [
  { name: 'Notes app', text: 'Write, search, colour and archive your notes. They’re still there when you come back.', made: 'React, Tailwind CSS', repo: 'Notes_App', Preview: NotesPreview },
  { name: 'Login system', text: 'Sign up, verify your email, and get back in when you forget your password.', made: 'React, Context API, Axios', repo: 'Authentication_System', Preview: LoginPreview },
  { name: 'Weather dashboard', text: 'Search for a city and see its temperature, humidity and wind right now.', made: 'HTML, CSS, JavaScript', repo: 'Weather_Dashboard', Preview: WeatherPreview },
]

const skills = [
  ['Building the page', ['React', 'JavaScript', 'HTML5 and CSS3', 'Tailwind CSS']],
  ['Handling the data', ['Redux', 'TanStack Query', 'Axios and REST APIs', 'Yup validation']],
  ['Everyday tools', ['Git and GitHub', 'Vercel', 'Vite', 'VS Code', 'ESLint']],
]

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="stage">
          <div className="photo"><img src={back} alt="" /></div>
          <h1 className="name" aria-label="Shahma Sharin">
            <span className="half left"><span>Shahma</span></span>
            <span className="half right"><span>Sharin</span></span>
          </h1>
          <div className="photo">
            <img src={front} alt="Shahma sitting at a café table, smiling, with her chin resting on her hand" />
          </div>
        </div>
        <div className="hero-text hero-left">
          <p className="role">Full stack developer, React and Python</p>
        </div>
        <div className="hero-text hero-right">
          <p>I build websites that are clear, easy to use and comfortable on any screen.</p>
          <a className="button light" href="#work">See my work</a>
        </div>
      </section>

      <section className="intro band">
        <h2>I build responsive, <span className="keep">user-focused</span> web applications.</h2>
        <p>
          I’m a full stack developer working with React and Python, with experience in reusable components, state
          management and API integration.
        </p>
        <Link className="button" to="/about">View my profile</Link>
      </section>

      <section className="work band" id="work">
        <h2>Things I’ve built</h2>
        <a className="feature" href={`${github}Eloria_e-commerce-frontend`} target="_blank" rel="noreferrer">
          <img src={eloria} width="1594" height="768" loading="lazy" alt="ÉLORIA home page with the headline “Find a fragrance that feels right.”" />
          <div className="feature-copy">
            <h3>ÉLORIA</h3>
            <div>
              <p>A perfume shop you can actually shop in: search, filters, wishlist, cart, checkout and past orders. Behind it is an admin panel for products, orders and users.</p>
              <p className="made">React, TanStack Query, Tailwind CSS</p>
              <span className="link">View on GitHub</span>
            </div>
          </div>
        </a>
        <div className="cards">
          {projects.map(({ name, text, made, repo, Preview }) => (
            <a className="card" key={repo} href={github + repo} target="_blank" rel="noreferrer">
              <div className="card-art"><Preview /></div>
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="made">{made}</p>
            </a>
          ))}
        </div>
        <p className="note">The three smaller previews are drawn for this site. Open a project to see the real thing on GitHub.</p>
      </section>

      <section className="skills band">
        <h2>What I work with</h2>
        <div className="skill-grid">
          {skills.map(([title, list]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
          <div className="backend">
            <h3>Backend</h3>
            <p className="python">Python</p>
            <p>Including data structures and algorithms.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
