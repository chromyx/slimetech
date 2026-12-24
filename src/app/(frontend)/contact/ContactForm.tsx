'use client'
import { to } from '@/lib/to'
import { useState } from 'react'
import { Arrow } from '../Card'
export default function ContactForm() {
  const [state, set] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [errors, report] = useState<Record<string, string>>({})
  if (state === 'sent')
    return (
      <div role="status">
        <h2>
          Message sent<em>.</em>
        </h2>
        <button className="outline" onClick={() => set('idle')}>
          Send another
        </button>
      </div>
    )
  return (
    <form
      noValidate
      aria-busy={state === 'sending'}
      onSubmit={async (e) => {
        e.preventDefault()
        if (state === 'sending') return
        const form = e.currentTarget
        set('sending')
        report({})
        try {
          const response = await fetch(to('/api/contact'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          })
          const result = await response.json()
          if (result.ok) {
            set('sent')
            return
          }
          report(result.errors)
          requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid=true]')?.focus())
        } catch {
          report({ form: 'Unable to send. Check your connection and try again.' })
        }
        set('idle')
      }}
    >
      <input type="hidden" name="website" autoComplete="off" />
      {['name', 'email', 'company', 'message'].map((key, i) => {
        const props = {
          name: key,
          id: key,
          required: i !== 2,
          readOnly: state === 'sending',
          maxLength: [120, 200, 160, 5000][i],
          'aria-invalid': !!errors[key],
          'aria-describedby': errors[key] ? key + '-error' : undefined,
          onChange: () => {
            if (errors[key]) report({ ...errors, [key]: '' })
          },
        }
        return (
          <div key={key}>
            <label htmlFor={key}>
              {['Name', 'Email', 'Company', 'Message'][i]}
              {i === 2 && <small> (optional)</small>}
            </label>
            {i === 3 ? (
              <textarea {...props} rows={5} />
            ) : (
              <input
                {...props}
                type={i === 1 ? 'email' : 'text'}
                autoComplete={['name', 'email', 'organization'][i]}
              />
            )}
            {errors[key] && (
              <span role="alert" id={key + '-error'}>
                {errors[key]}
              </span>
            )}
          </div>
        )
      })}
      {errors.form && <p role="alert">{errors.form}</p>}
      <button className="solid" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send message'}
        <Arrow />
      </button>
    </form>
  )
}
