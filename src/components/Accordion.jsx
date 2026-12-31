import { useState } from 'react'

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="accordion">
      {items.map(({ name, tools, content }, i) => (
        <div className={i === open ? 'fold open' : 'fold'} key={name}>
          <h3>
            <button
              type="button"
              id={`fold-${i}`}
              aria-expanded={i === open}
              aria-controls={`fold-panel-${i}`}
              onClick={() => setOpen(i === open ? -1 : i)}
            >
              <span className="fold-name">{name}</span>
              <span className="fold-tools">{tools}</span>
              <span className="sign" aria-hidden="true" />
            </button>
          </h3>
          <div className="fold-panel" id={`fold-panel-${i}`} role="region" aria-labelledby={`fold-${i}`}>
            <div>{content}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
