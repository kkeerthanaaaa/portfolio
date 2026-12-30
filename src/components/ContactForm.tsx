import { useState, type FormEvent } from 'react'
import { profile } from '../data/site'

const endpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT
type Fields = 'name' | 'email' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'drafted' | 'failed'

const check: Record<Fields, (v: string) => string> = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Write at least 10 characters.'),
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({})
  const [status, setStatus] = useState<Status>('idle')

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`)}&body=${encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)}`

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found: Partial<Record<Fields, string>> = {}
    for (const k of Object.keys(check) as Fields[]) {
      const msg = check[k](values[k])
      if (msg) found[k] = msg
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      ;(e.currentTarget.elements.namedItem(first) as HTMLElement).focus()
      return
    }
    if (!endpoint) {
      window.location.href = mailto
      setStatus('drafted')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues({ name: '', email: '', message: '' })
    } catch {
      setStatus('failed')
    }
  }

  const field = (name: Fields, label: string) => {
    const props = {
      id: name,
      name,
      className: 'field',
      value: values[name],
      'aria-invalid': !!errors[name],
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
      onChange: (e: { target: { value: string } }) => {
        setValues((v) => ({ ...v, [name]: e.target.value }))
        setStatus('idle')
        if (errors[name]) setErrors((x) => ({ ...x, [name]: check[name](e.target.value) }))
      },
    }
    return (
      <div>
        <label htmlFor={name} className="text-sm text-soft">{label}</label>
        {name === 'message' ? <textarea rows={4} {...props} /> : <input type={name === 'email' ? 'email' : 'text'} autoComplete={name} {...props} />}
        {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm font-medium">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {field('name', 'Your name')}
        {field('email', 'Your email')}
      </div>
      {field('message', 'Message')}
      <button className="btn-solid w-full cursor-pointer sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : endpoint ? 'Send message' : 'Open in email app'}
      </button>
      {!endpoint && status === 'idle' && <p className="text-sm text-soft">This opens a pre-filled draft. Nothing is sent until you send it from your email app.</p>}
      <div role="status" className="text-sm">
        {status === 'sent' && <p>Thank you, your message has been sent.</p>}
        {status === 'drafted' && (
          <p>
            Your draft should now be open; press send there to deliver it. Nothing opened? <a className="link" href={mailto}>Try again</a> or write to {profile.email}.
          </p>
        )}
        {status === 'failed' && (
          <p>
            The message could not be sent. <a className="link" href={mailto}>Email it instead</a>.
          </p>
        )}
      </div>
    </form>
  )
}
