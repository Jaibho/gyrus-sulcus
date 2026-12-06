import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Gyrus Sulcus वेबसाइट के उपयोग की शर्तें। Terms of Service for using the Gyrus Sulcus website.',
  alternates: { canonical: '/terms' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
