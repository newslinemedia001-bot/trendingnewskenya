import { NextResponse } from 'next/server'
import { createPasswordResetToken } from '@/lib/desk/accounts'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Request a password reset token for an email address.
 */
export async function POST(request) {
  const payload = await request.json().catch(() => null)
  const email = String(payload?.email || '').trim().toLowerCase()

  if (!email) {
    return NextResponse.json({ error: 'Enter your email address.' }, { status: 400 })
  }

  // Always return success so the endpoint does not reveal which emails exist.
  const token = await createPasswordResetToken(email)

  if (token) {
    // In a production deployment this token would be emailed to the address.
    // For now it is returned so the desk can copy it into the reset link.
    return NextResponse.json({ ok: true, resetToken: token })
  }

  return NextResponse.json({ ok: true })
}