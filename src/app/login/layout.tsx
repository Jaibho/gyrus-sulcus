import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // no real content yet — keep out of search/AdSense review
  title: "Login",
  description: "Gyrus Sulcus में लॉगिन करें। Log in to Gyrus Sulcus.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
