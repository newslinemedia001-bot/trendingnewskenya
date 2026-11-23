'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import styles from './reset-password.module.css'

export default function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token') || ''

  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)
    setPending(true)

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(data.error || 'That reset could not be completed. Try again.')
        setPending(false)
        return
      }

      setPending(false)
      setMessage({
        text: 'Your password has been reset. You can now sign in.',
      })
    } catch {
      setError('Could not reach the server. Check your connection and try again.')
      setPending(false)
    }
  }

  if (!token) {
    return (
      <div className={styles.wrap}>
        <div className={styles.card}>
          <p className={styles.kicker}>Newsroom</p>
          <h1 className={styles.title}>Reset password</h1>
          <p className={styles.dek}>No reset link was supplied.</p>
          <p className={styles.back}>
            <Link href="/login">← Back to sign in</Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <p className={styles.kicker}>Newsroom</p>
        <h1 className={styles.title}>Reset password</h1>
        <p className={styles.dek}>Enter your new password. It must be at least 8 characters.</p>

        {error ? <p className={styles.error} role="alert">{error}</p> : null}

        {message ? (
          <p className={styles.notice} role="status">{message.text}</p>
        ) : null}

        {!message && (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="password" className={styles.label}>
                New password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            <button type="submit" className={styles.submit} disabled={pending}>
              {pending ? 'Resetting…' : 'Set password'}
            </button>
          </form>
        )}

        <p className={styles.back}>
          <Link href="/login">← Back to sign in</Link>
        </p>
      </div>
    </div>
  )
}