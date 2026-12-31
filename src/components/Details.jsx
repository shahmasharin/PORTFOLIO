import { details } from '../contact.js'

export default function Details() {
  return (
    <dl className="details">
      {details.map(([label, text, href]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {href ? (
              <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{text}</a>
            ) : text}
          </dd>
        </div>
      ))}
    </dl>
  )
}
