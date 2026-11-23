import ResetPasswordForm from './ResetPasswordForm'

export const metadata = {
  title: 'Reset password',
  description: 'Set a new password for your Trending News Kenya newsroom account.',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default function ResetPasswordPage() {
  return <ResetPasswordForm />
}