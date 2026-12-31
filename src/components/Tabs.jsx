import { useRef, useState } from 'react'

export default function Tabs({ label, tabs }) {
  const [current, setCurrent] = useState(0)
  const buttons = useRef([])

  function onKeyDown(event) {
    const last = tabs.length - 1
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setCurrent(next)
    buttons.current[next].focus()
  }

  return (
    <div className="tabs">
      <div className="tab-list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map(({ name }, i) => (
          <button
            key={name}
            ref={(el) => { buttons.current[i] = el }}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-controls={`panel-${i}`}
            aria-selected={i === current}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="panels">
        {tabs.map(({ name, content }, i) => (
          <div
            key={name}
            role="tabpanel"
            id={`panel-${i}`}
            aria-labelledby={`tab-${i}`}
            className={i === current ? 'panel open' : 'panel'}
          >
            {content}
          </div>
        ))}
      </div>
    </div>
  )
}
