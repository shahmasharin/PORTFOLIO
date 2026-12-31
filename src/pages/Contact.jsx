import { useState } from 'react'
import CopyEmail from '../components/CopyEmail.jsx'
import { email, mailto } from '../contact.js'

const topics = ['A job', 'A project', 'Something else']
const subjects = ['A job opportunity', 'A project', 'Hello from your portfolio']

const profiles = [
  ['LinkedIn', 'My experience', 'https://www.linkedin.com/in/shahmasharin'],
  ['GitHub', 'My projects', 'https://github.com/shahmasharin'],
]

export default function Contact() {
  const [topic, setTopic] = useState(0)

  return (
    <main className="contact">
      <h1>Let’s work together</h1>
      <p className="lead">I’m based in Kozhikode, Kerala, and looking for a full stack developer role.</p>

      <div className="blocks">
        <section className="block write">
          <fieldset>
            <legend>I’d like to talk about</legend>
            <div className="topics">
              {topics.map((name, i) => (
                <label key={name}>
                  <input type="radio" name="topic" checked={topic === i} onChange={() => setTopic(i)} />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="address">{email}</p>
          <div className="write-actions">
            <a className="button light" href={mailto(subjects[topic])}>Write an email</a>
            <CopyEmail />
          </div>
        </section>

        {profiles.map(([name, text, href]) => (
          <a className="block profile" key={name} href={href} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 25 25 7M10 7h15v15" /></svg>
            <span>
              <strong>{name}</strong>
              {text}
            </span>
          </a>
        ))}
      </div>
    </main>
  )
}
