import ForgotPasswordForm from './ForgotPasswordForm'

export const metadata = {
  title: 'Forgot password',
  description: 'Reset your Trending News Kenya newsroom password.',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />
}