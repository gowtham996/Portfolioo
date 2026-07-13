import { useState } from 'react'

const initialFields = { name: '', email: '', message: '', company: '' }

const inputClass =
  'w-full border-b-2 border-ink/25 bg-transparent py-3 font-sans text-lg text-ink placeholder:text-ink/30 outline-none transition-colors focus:border-ink'

export default function EnquiryForm() {
  const [fields, setFields] = useState(initialFields)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('')

  function update(key) {
    return (e) => setFields((f) => ({ ...f, [key]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim()) {
      setStatus('error')
      setErrorMsg('Please fill in your name, email, and a message.')
      return
    }

    setStatus('submitting')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setFields(initialFields)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="border-2 border-ink px-6 py-10 text-center sm:px-10">
        <p className="font-display text-2xl uppercase tracking-tight text-ink sm:text-3xl">
          Message sent
        </p>
        <p className="mt-2 font-sans text-base text-ink/70">
          Thanks for reaching out — I read everything and will reply soon.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="link-draw mt-6 font-mono text-xs uppercase tracking-widest text-ink/60 hover:text-ink"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      {/* Honeypot — hidden from real users, catches simple bots */}
      <input
        type="text"
        name="company"
        value={fields.company}
        onChange={update('company')}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      />

      <label className="block">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Name</span>
        <input
          type="text"
          value={fields.name}
          onChange={update('name')}
          placeholder="Your name"
          className={inputClass}
          maxLength={200}
          required
        />
      </label>

      <label className="block">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Email</span>
        <input
          type="email"
          value={fields.email}
          onChange={update('email')}
          placeholder="you@company.com"
          className={inputClass}
          maxLength={200}
          required
        />
      </label>

      <label className="block">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Message</span>
        <textarea
          value={fields.message}
          onChange={update('message')}
          placeholder="What are you building?"
          rows={4}
          className={`${inputClass} resize-none`}
          maxLength={5000}
          required
        />
      </label>

      {status === 'error' && (
        <p className="font-mono text-xs uppercase tracking-widest text-accent-red">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group inline-flex w-fit items-center gap-3 bg-ink px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-paper transition-opacity will-change-transform disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
        {status !== 'submitting' && (
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        )}
      </button>
    </form>
  )
}
