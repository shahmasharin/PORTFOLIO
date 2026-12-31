import { Link } from 'react-router-dom'
import photo from '../assets/shahma-about.webp'
import CopyEmail from '../components/CopyEmail.jsx'
import Tabs from '../components/Tabs.jsx'

const tabs = [
  {
    name: 'Experience',
    content: (
      <>
        <h3>React Frontend Developer Intern</h3>
        <p className="meta">Bridgeon Solutions, May 2026 to present</p>
        <ul className="lines">
          <li>Develop front-end features and reusable components in a live development environment.</li>
          <li>Manage application data across components with Redux.</li>
          <li>Work with senior developers to turn requirements into responsive interfaces.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'Education',
    content: (
      <>
        <h3>Bachelor of Computer Applications</h3>
        <p className="meta">Jain University (Online), 2026 to present</p>
        <h3 className="next">Higher Secondary, Commerce</h3>
        <p className="meta">Kerala, 2026, graduated with 94.6%</p>
      </>
    ),
  },
  {
    name: 'How I work',
    content: (
      <>
        <h3>Clear, consistent and responsive</h3>
        <p className="meta">What I aim for in every project</p>
        <ul className="lines">
          <li>Reusable parts that keep an interface consistent and easy to maintain.</li>
          <li>Layouts that work equally well on phones, tablets and desktops.</li>
          <li>Shared, reviewable work through Git and GitHub.</li>
        </ul>
      </>
    ),
  },
]

export default function About() {
  return (
    <main>
      <section className="about-top">
        <div className="about-copy">
          <h1>About me</h1>
          <p className="lead">I’m a full stack developer based in Kozhikode, Kerala, working with React and Python.</p>
          <p>
            I currently build front-end features at Bridgeon Solutions while studying for my degree in computer
            applications.
          </p>
          <div className="about-actions">
            <Link className="button light" to="/work">See my work</Link>
            <CopyEmail />
          </div>
        </div>
        <div className="portrait">
          <img src={photo} width="500" height="1030" alt="Shahma Sharin standing with her hands folded, smiling" />
        </div>
      </section>

      <section className="background band">
        <h2>My background</h2>
        <Tabs label="My background" tabs={tabs} />
      </section>
    </main>
  )
}
