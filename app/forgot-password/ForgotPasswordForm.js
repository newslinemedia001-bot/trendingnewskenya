'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from './forgot-password.module.css'

const RESET_LINK = (token) => `/reset-password?token=${encodeURIComponent(token)}`

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)
    setMessage(null)
    setPending(true)

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(data.error || 'That request failed. Try again.')
        setPending(false)
        return
      }

      setPending(false)
      if (data.resetToken) {
        setMessage({
          text: `Reset link for ${email}: ${window.location.origin}${RESET_LINK(data.resetToken)}`,
        })
      } else {
        setMessage({
          text: `If an account exists for ${email}, a reset link has been sent.`,
        })
      }
    } catch {
      setError('Could not reach the server. Check your connection and try again.')
      setPending(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <p className={styles.kicker}>Newsroom</p>
        <h1 className={styles.title}>Forgot password</h1>
        <p className={styles.dek}>
          Enter your email address and we’ll show you a reset link you can use to set a new password.
        </p>

        {error ? <p className={styles.error} role="alert">{error}</p> : null}

        {message ? (
          <p className={styles.notice} role="status">
            {message.text}
          </p>
        ) : null}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.submit} disabled={pending}>
            {pending ? 'Sending…' : 'Send reset link'}
          </button>
        </form>

        <p className={styles.back}>
          <Link href="/login">← Back to sign in</Link>
        </p>
      </div>
    </div>
  )
}