import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // no real content yet — keep out of search/AdSense review
  title: "Store",
  description: "पुस्तकें, ई-बुक और अध्ययन सामग्री। Books, e-books and study material.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
