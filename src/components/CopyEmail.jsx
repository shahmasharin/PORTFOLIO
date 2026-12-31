import { useEffect, useState } from 'react'
import { email } from '../contact.js'

export default function CopyEmail() {
  const [label, setLabel] = useState('Copy my email')

  useEffect(() => {
    if (label === 'Copy my email') return
    const timer = setTimeout(() => setLabel('Copy my email'), 3000)
    return () => clearTimeout(timer)
  }, [label])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Email copied')
    } catch {
      setLabel(email)
    }
  }

  return (
    <button type="button" className="button outline" onClick={copy}>
      <span aria-live="polite">{label}</span>
    </button>
  )
}
