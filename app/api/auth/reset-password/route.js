import { NextResponse } from 'next/server'
import { consumePasswordResetToken } from '@/lib/desk/accounts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Set a new password using a one-time reset token.
 */
export async function POST(request) {
  const payload = await request.json().catch(() => null)
  const token = String(payload?.token || '')
  const password = String(payload?.password || '')

  if (!token || !password) {
    return NextResponse.json(
      { error: 'A reset token and a new password are required.' },
      { status: 400 }
    )
  }

  const result = await consumePasswordResetToken(token, password)
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.form }, { status: 422 })
  }

  return NextResponse.json({ ok: true })
}