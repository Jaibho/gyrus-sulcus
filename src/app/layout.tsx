import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'
import SocialBar from '@/components/SocialBar'

// Google AdSense publisher id, e.g. "ca-pub-1234567890123456".
// Set NEXT_PUBLIC_ADSENSE_CLIENT in the environment (Vercel → Settings → Env)
// to switch on monetization. When unset, no ad code loads (nothing breaks).
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

export const metadata: Metadata = {
  title: {
    default: 'Gyrus Sulcus | UPSC/IAS/RAS Preparation - Daily MCQs & Articles',
    template: '%s | Gyrus Sulcus',
  },
  description: 'UPSC, IAS, RAS और State PCS की तैयारी के लिए रोज़ 25 नए MCQs, विस्तृत लेख और हस्तलिखित नोट्स। हिंदी और English दोनों में। Daily MCQs, articles, handwritten notes for UPSC, IAS, RAS, LDC preparation.',
  keywords: ['UPSC', 'IAS', 'RAS', 'MCQ', 'Gyrus Sulcus', 'LDC', 'competitive exam', 'Hindi preparation'],
  authors: [{ name: 'Dharmendra Sir - Gyrus Sulcus' }],
  openGraph: {
    title: 'Gyrus Sulcus | UPSC/IAS/RAS Preparation',
    description: 'रोज़ 25 नए MCQs, लेख और नोट्स — UPSC, IAS, RAS, LDC की तैयारी के लिए',
    url: 'https://gyrussulcus.com',
    siteName: 'Gyrus Sulcus',
    images: [
      {
        url: '/banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Gyrus Sulcus - I know that I don\'t know',
      },
    ],
    locale: 'hi_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gyrus Sulcus | UPSC/IAS/RAS Preparation',
    description: 'रोज़ 25 नए MCQs, लेख और नोट्स',
    images: ['/banner.jpg'],
  },
  manifest: '/manifest.webmanifest',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gyrussulcus.com'),
  // AdSense site verification (only emitted when a publisher id is configured)
  ...(ADSENSE_CLIENT ? { other: { 'google-adsense-account': ADSENSE_CLIENT } } : {}),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>
        {/* Google AdSense loader — enables Auto Ads once approved. Loads only
            when NEXT_PUBLIC_ADSENSE_CLIENT is set, so the site stays clean until
            monetization is switched on. */}
        {ADSENSE_CLIENT && (
          <Script
            id="adsbygoogle-init"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <ClientLayout>{children}</ClientLayout>
        {/* Fixed logo — bottom-left */}
        <a
          href="/"
          style={{
            position: 'fixed',
            bottom: '16px',
            left: '16px',
            zIndex: 9999,
            display: 'block',
            width: '56px',
            height: '56px',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.20)',
          }}
          aria-label="Gyrus Sulcus Home"
        >
          <img src="/logo.jpg" alt="Gyrus Sulcus" width={56} height={56} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </a>

        {/* Fixed social bar — right side, vertically centered */}
        <SocialBar />

        {/* Global watermark — fixed, full-page, pointer-events none, z-index below logo/social */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9997,
            pointerEvents: 'none',
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='180'%3E%3Ctext transform='rotate(-30 150 90)' x='10' y='100' font-family='Arial' font-size='22' font-weight='700' fill='%231e40af' opacity='0.045' letter-spacing='4'%3EGYRUS SULCUS%3C/text%3E%3C/svg%3E\")",
            backgroundRepeat: 'repeat',
          }}
        />

        {/* noscript note — articles and pages are server-rendered and readable
            without JavaScript; only the interactive quiz needs it. */}
        <noscript>
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#6b7280', padding: '8px' }}>
            इंटरैक्टिव क्विज़ के लिए JavaScript आवश्यक है। Interactive quizzes need JavaScript; all articles can be read without it.
          </p>
        </noscript>
        <Script id="adsterra-social-bar" strategy="afterInteractive" data-cfasync="false" src="https://bauval.org/14/8013f72f33508194dfd7482edaa4560c" />
        <Script id="adsterra-popunder" strategy="beforeInteractive" data-cfasync="false" src="https://abscloud.org/1/7ec662847f3c31d47873159374f53f5c" />
      </body>
    </html>
  )
}
