'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Dancing_Script } from 'next/font/google'
import { useLanguage } from '@/lib/LanguageContext'
import {
  Microscope, Scale, BarChart3, Globe, Newspaper,
  CheckCircle, Languages, Smartphone, FileDown, ArrowRight, HeartPulse,
  Play, Phone, Users, MessageCircle, BookOpen, FileText, Clock,
  ShoppingCart, Pen, BookMarked, Archive, Tag, GraduationCap
} from 'lucide-react'

function getSecondsUntil8AM() {
  const now = new Date()
  const next8AM = new Date()
  next8AM.setHours(8, 0, 0, 0)
  if (now >= next8AM) next8AM.setDate(next8AM.getDate() + 1)
  return Math.floor((next8AM.getTime() - now.getTime()) / 1000)
}

const dancingScript = Dancing_Script({ subsets: ['latin'], weight: ['700'] })
const subjects = [
  { key: 'science_tech', icon: Microscope, hi: 'विज्ञान एवं प्रौद्योगिकी', en: 'Science & Technology', color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { key: 'polity', icon: Scale, hi: 'भारतीय राजव्यवस्था', en: 'Indian Polity', color: 'bg-amber-50 text-amber-600 border-amber-200' },
  { key: 'economy', icon: BarChart3, hi: 'अर्थव्यवस्था', en: 'Economy', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  { key: 'geography', icon: Globe, hi: 'भूगोल एवं पर्यावरण', en: 'Geography & Environment', color: 'bg-purple-50 text-purple-600 border-purple-200' },
  { key: 'current_affairs', icon: Newspaper, hi: 'समसामयिकी', en: 'Current Affairs', color: 'bg-rose-50 text-rose-600 border-rose-200' },
]

// NOTE: Every id below is a real, verified video from the GYRUS SULCUS channel
// (https://www.youtube.com/@gyrussulcus1908). Do not add an id you have not
// confirmed resolves to a live video — broken thumbnails/links look unprofessional.
// Static fallback used only if the live /api/latest-videos fetch fails.
// These are the real newest uploads as of the last update; the live API
// (channel RSS/scrape) keeps the ribbon current automatically after deploy.
const latestVideos = [
  { id: 'O_4NPNA4Cpk', titleHi: 'Mecca Agreement — तुर्की-पाकिस्तान-सऊदी', titleEn: 'Mecca Agreement — Turkey-Pakistan-Saudi', tagHi: 'भू-राजनीति', tagEn: 'Geopolitics' },
  { id: 'O81L-8IHUiY', titleHi: 'सर्पदंश उत्तरजीविता गाइड', titleEn: 'Snakebite Survival Guide', tagHi: 'स्वास्थ्य', tagEn: 'Health' },
  { id: 'K-eH1VGD8no', titleHi: 'एंटी-वेनम कैसे बनता है?', titleEn: 'How Anti-Venom Is Made & How It Works?', tagHi: 'विज्ञान', tagEn: 'Science' },
  { id: 'a5imsjWTiis', titleHi: 'हीलियम — दुनिया का नया सोना', titleEn: 'Helium: The New Gold of the World', tagHi: 'विज्ञान', tagEn: 'Science' },
]

const mostViewedVideos = [
  { id: 'jAiba2Di260', titleHi: 'क्रिटिकल थिंकिंग', titleEn: 'Critical Thinking', tagHi: 'लोकप्रिय', tagEn: 'Popular' },
  { id: 'F6eOS4XKeL8', titleHi: 'ब्रह्मांड की उत्पत्ति', titleEn: 'Origin of the Universe', tagHi: 'विज्ञान', tagEn: 'Science' },
  { id: 'ds_hc0lk23M', titleHi: 'मानव स्मृति और मस्तिष्क', titleEn: 'Human Memory & Brain', tagHi: 'मनोविज्ञान', tagEn: 'Psychology' },
  { id: 'AaVBjzPR9Jk', titleHi: 'NATO ईरान पर चुप क्यों है?', titleEn: 'Why NATO is Silent on Iran?', tagHi: 'भू-राजनीति', tagEn: 'Geopolitics' },
  { id: '69vbyEZXPao', titleHi: 'जीव विज्ञान — रोचक तथ्य', titleEn: 'Biology — Key Facts', tagHi: 'जीव विज्ञान', tagEn: 'Biology' },
  { id: 'XsWc6k5Q0Dk', titleHi: 'गिरोलैंडो (जीव विज्ञान)', titleEn: 'Girolando (Biology)', tagHi: 'जीव विज्ञान', tagEn: 'Biology' },
]

export type HomeArticle = {
  slug: string
  title: string
  title_en?: string
  category?: string
  excerpt?: string
  excerpt_en?: string
  created_at: string
  is_published?: boolean
}

function ArticleRibbon({ articles, t }: {
  articles: HomeArticle[]
  t: (hi: string, en: string) => string
}) {
  if (!articles.length) return null
  return (
    <div className="flex gap-4 overflow-x-auto pb-3 snap-x -mx-4 px-4">
      {articles.map((a) => (
        <Link
          key={a.slug}
          href={`/articles/${a.slug}`}
          className="snap-start shrink-0 w-64 sm:w-72 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-lg hover:border-brand-200 transition-all group flex flex-col"
        >
          {a.category && (
            <span className="self-start bg-brand-50 text-brand-600 text-[11px] px-2 py-0.5 rounded-full font-medium mb-2">
              {a.category}
            </span>
          )}
          <h4 className="font-bold text-gray-900 leading-snug line-clamp-3 group-hover:text-brand-500 transition-colors">
            {t(a.title, a.title_en || a.title)}
          </h4>
          {(a.excerpt || a.excerpt_en) && (
            <p className="text-gray-500 text-sm mt-2 line-clamp-2">
              {t(a.excerpt || '', a.excerpt_en || a.excerpt || '')}
            </p>
          )}
          <span className="mt-auto pt-3 text-brand-500 text-sm font-medium flex items-center gap-1">
            {t('पढ़ें', 'Read')} <ArrowRight size={14} />
          </span>
        </Link>
      ))}
    </div>
  )
}

function VideoRibbon({ title, videos, t }: {
  title: string
  videos: { id: string; titleHi: string; titleEn: string; tagHi: string; tagEn: string }[]
  t: (hi: string, en: string) => string
}) {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-gray-800 mb-3">{title}</h3>
      <div className="flex gap-4 overflow-x-auto pb-3 snap-x -mx-4 px-4">
        {videos.map((video) => (
          <a
            key={`${title}-${video.id}`}
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="snap-start shrink-0 w-64 sm:w-72 bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group"
          >
            <div className="relative aspect-video bg-gray-900">
              <img
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.titleEn}
                loading="lazy"
                className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play size={20} className="text-white ml-0.5" fill="white" />
                </div>
              </div>
              <span className="absolute top-2 left-2 bg-black/70 text-white text-[11px] px-2 py-0.5 rounded-full font-medium">
                {t(video.tagHi, video.tagEn)}
              </span>
            </div>
            <div className="p-3">
              <h4 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 group-hover:text-brand-500 transition-colors">
                {t(video.titleHi, video.titleEn)}
              </h4>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

const features = [
  { icon: CheckCircle, hi: 'गुणवत्तापूर्ण MCQs', en: 'Quality MCQs', descHi: 'हर दिन 25 नए, परीक्षा-केंद्रित प्रश्न (पाँच विषय × 5) जो आपको वास्तविक परीक्षा के लिए तैयार करते हैं।', descEn: '25 new exam-focused questions every day (five subjects × 5) that prepare you for the real exam.' },
  { icon: Languages, hi: 'द्विभाषी सामग्री', en: 'Bilingual Content', descHi: 'हिंदी और English दोनों माध्यमों में उत्कृष्ट गुणवत्ता वाली अध्ययन सामग्री उपलब्ध।', descEn: 'High quality study material available in both Hindi and English.' },
  { icon: Smartphone, hi: 'सभी डिवाइस पर अनुकूल', en: 'All Device Friendly', descHi: 'फ़ोन, टैबलेट या लैपटॉप — कहीं भी और कभी भी अध्ययन करें बिना किसी रुकावट के।', descEn: 'Phone, tablet or laptop — study anywhere, anytime without interruption.' },
  { icon: FileDown, hi: 'PDF नोट्स डाउनलोड', en: 'PDF Notes Download', descHi: 'संविधान, इतिहास, भूगोल और सामान्य ज्ञान की PDF हिंदी और English में मुफ़्त डाउनलोड करें।', descEn: 'Free Hindi and English PDFs on the Constitution, history, geography and general knowledge.' },
]

// Store/merchandise is not launched yet. Flip to true (and re-add the /store
// links in Navbar.tsx + Footer.tsx) when stock is ready to go live.
const STORE_LAUNCHED = false

const studyItems = [
  { icon: Pen,         emoji: '✍️', hi: 'हस्तलिखित नोट्स',           en: 'Handwritten Notes',          price: '₹199', descHi: 'टॉपर्स की शैली में',        descEn: 'Topper-style notes' },
  { icon: BookOpen,    emoji: '📗', hi: 'किताबें',                     en: 'Books',                      price: '₹349', descHi: 'Dharmendra Sir द्वारा',     descEn: 'By Dharmendra Sir' },
  { icon: BookMarked,  emoji: '📒', hi: 'बुकलेट्स',                    en: 'Booklets',                   price: '₹99',  descHi: 'विषय-केंद्रित संकलन',       descEn: 'Topic-focused digests' },
  { icon: Archive,     emoji: '📁', hi: 'PYQ संकलन',                   en: 'PYQ Compilations',           price: '₹249', descHi: '2025 तक के प्रश्न',         descEn: 'Questions up to 2025' },
]
const merchItems = [
  { emoji: '🧢', hi: 'टोपी (Cap)',        en: 'Cap',          price: '₹299', descHi: 'Gyrus Sulcus लोगो के साथ',   descEn: 'With Gyrus Sulcus logo' },
  { emoji: '👕', hi: 'टी-शर्ट',           en: 'T-Shirt',      price: '₹499', descHi: 'प्रेरक उद्धरण के साथ',       descEn: 'With motivational quote' },
  { emoji: '☂️', hi: 'छाता',              en: 'Umbrella',     price: '₹599', descHi: 'हर मौसम के लिए',             descEn: 'For every season' },
  { emoji: '🖼️', hi: 'पोस्टर',            en: 'Poster',       price: '₹149', descHi: 'प्रेरक A3 पोस्टर',           descEn: 'Motivational A3 poster' },
  { emoji: '☕', hi: 'कॉफी मग',           en: 'Coffee Mug',   price: '₹249', descHi: '"I know that I don\'t know"', descEn: '"I know that I don\'t know"' },
]

const stats = [
  { icon: Users, num: '13L+', hi: 'YouTube Subscribers', en: 'YouTube Subscribers', live: 'youtube' as const },
  { icon: MessageCircle, num: '14K+', hi: 'Telegram Members', en: 'Telegram Members', live: 'telegram' as const },
  { icon: BookOpen, num: '', hi: 'कुल MCQs', en: 'Total MCQs', count: 'mcqs' as const },
  { icon: FileText, num: '', hi: 'लेख', en: 'Articles', count: 'articles' as const },
]

// Compact count formatter: 2099581 -> "20.99L", 21040 -> "21K"
function fmtCount(n: number): string {
  if (n >= 10000000) return (n / 10000000).toFixed(2).replace(/\.?0+$/, '') + 'Cr'
  if (n >= 100000) return (n / 100000).toFixed(2).replace(/\.?0+$/, '') + 'L'
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K'
  return String(n)
}

export default function HomePage({
  initialArticles,
  articleCount,
  mcqCount,
}: {
  initialArticles: HomeArticle[]
  articleCount: number
  mcqCount: number | null
}) {
  const { t } = useLanguage()
  const [countdown, setCountdown] = useState<number | null>(null)

  // Live "Latest Videos" — pulled from the channel via /api/latest-videos.
  // Falls back to the static `latestVideos` list if the fetch fails.
  const [liveLatest, setLiveLatest] = useState<typeof latestVideos | null>(null)

  // Article headings for the homepage scrollable ribbon (from /data/articles.json)
  // Server-rendered: passed in by src/app/page.tsx so they are in the HTML.
  const homeArticles = initialArticles

  // Live social counts (YouTube subscribers + Telegram members) via /api/stats
  const [liveCounts, setLiveCounts] = useState<{ youtube: number | null; telegram: number | null }>({ youtube: null, telegram: null })

  useEffect(() => {
    // Set after mount only: the clock differs between server and browser.
    setCountdown(getSecondsUntil8AM())
    const id = setInterval(() => setCountdown(getSecondsUntil8AM()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch('/api/latest-videos')
      .then((r) => r.json())
      .then((d: { videos?: { id: string; title: string }[] }) => {
        if (cancelled || !d.videos || d.videos.length === 0) return
        setLiveLatest(
          d.videos.slice(0, 4).map((v) => ({
            id: v.id,
            titleHi: v.title,
            titleEn: v.title,
            tagHi: 'नया',
            tagEn: 'New',
          }))
        )
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    const load = () =>
      fetch('/api/stats')
        .then((r) => r.json())
        .then((d: { youtube?: number | null; telegram?: number | null }) => {
          if (cancelled) return
          setLiveCounts({ youtube: d.youtube ?? null, telegram: d.telegram ?? null })
        })
        .catch(() => {})
    load()
    const id = setInterval(load, 120000) // refresh every 2 min for a "live" feel
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [])


  const ch = countdown === null ? '--' : Math.floor(countdown / 3600).toString().padStart(2, '0')
  const cm = countdown === null ? '--' : Math.floor((countdown % 3600) / 60).toString().padStart(2, '0')
  const cs = countdown === null ? '--' : (countdown % 60).toString().padStart(2, '0')

  return (
    <>
      {/* Hero Section */}
      <section className="overflow-hidden">
        <div className="relative w-full">
          <Image
            src="/banner.jpg"
            alt="Gyrus Sulcus — I know that I don't know"
            width={1200}
            height={400}
            className="w-full h-auto object-cover"
            priority
          />
          {/* About button + handwritten signature overlay (bottom-right, near the photo) */}
          <div className="absolute flex flex-col items-end gap-2" style={{ bottom: '8%', right: '5%' }}>
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 rounded-full border border-amber-200/50 bg-black/35 backdrop-blur-sm px-3.5 py-1.5 text-xs sm:text-sm font-medium text-amber-50 shadow-lg transition-all hover:bg-black/55 hover:border-amber-200/90"
              style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
            >
              {t('धर्मेंद्र सर के बारे में', 'About Dharmendra Sir')}
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <div
              className={`${dancingScript.className}`}
              style={{
                fontSize: 'clamp(22px, 3vw, 36px)',
                color: 'rgba(255, 235, 180, 0.92)',
                textShadow: '0 1px 6px rgba(0,0,0,0.45)',
                lineHeight: 1,
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              — Dharmendra
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-brand-600 to-brand-800 py-5">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-center">
            <Link href="/tests" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-brand-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg">
              {t('आज का टेस्ट दें', 'Take Today\'s Test')} <ArrowRight size={18} />
            </Link>
            <Link href="/articles" className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
              {t('लेख पढ़ें', 'Read Articles')}
            </Link>
            <Link href="/courses" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 text-white font-semibold rounded-xl hover:bg-teal-600 transition-colors shadow-lg">
              {t('कोर्स', 'Courses')} <GraduationCap size={18} />
            </Link>
            <Link href="/courses#get-app" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-400 text-amber-900 font-semibold rounded-xl hover:bg-amber-300 transition-colors shadow-lg">
              {t('ऐप डाउनलोड करें', 'Get the App')} <Smartphone size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="max-w-4xl mx-auto text-center px-4 py-10">
        <p className="text-gray-600 text-lg leading-relaxed">
          {t(
            'UPSC, IAS, RAS और State PCS की तैयारी के लिए आपका दैनिक साथी। गुणवत्तापूर्ण MCQs और लेखों के साथ निरंतरता बनाएं।',
            'Your daily companion for UPSC, IAS, RAS and State PCS preparation. Build consistency with quality MCQs and articles.'
          )}
        </p>
      </section>

      {/* Today's Tests */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        {/* Daily quiz hook */}
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
          <span className="text-lg">🔥</span>
          <div className="flex-1">
            <span className="font-bold text-amber-800 text-sm">{t('हर दिन नया क्विज़!', 'New Quiz Every Day!')}</span>
            <span className="text-amber-600 text-xs ml-2">{t('अगला क्विज़:', 'Next quiz:')} <span className="font-mono font-semibold">{ch}:{cm}:{cs}</span></span>
          </div>
          <Clock size={16} className="text-amber-500 shrink-0" />
        </div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{t('आज के टेस्ट', 'Today\'s Tests')}</h2>
          <Link href="/tests" className="text-brand-500 font-medium text-sm flex items-center gap-1 hover:underline">
            {t('सभी देखें', 'View All')} <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub) => (
            <Link key={sub.key} href={`/tests?subject=${sub.key}`} className="flex items-center gap-4 p-4 rounded-xl border bg-white hover:shadow-md transition-all group">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${sub.color}`}><sub.icon size={22} /></div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{t(sub.hi, sub.en)}</h3>
                <p className="text-sm text-gray-500">{t('5 प्रश्न', '5 Questions')}</p>
              </div>
              <span className="text-brand-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                {t('शुरू करें', 'Start')} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
          <Link href="/practice/human-body" className="flex items-center gap-4 p-4 rounded-xl border bg-white hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center text-rose-600 bg-rose-50"><HeartPulse size={22} /></div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{t('मानव शरीर', 'Human Body')}</h3>
              <p className="text-sm text-gray-500">{t('अभ्यास प्रश्न बैंक', 'Practice question bank')}</p>
            </div>
          </Link>
          <Link href="/practice/world-geography" className="flex items-center gap-4 p-4 rounded-xl border bg-white hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center text-sky-700 bg-sky-50"><Globe size={22} /></div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{t('विश्व भूगोल', 'World Geography')}</h3>
              <p className="text-sm text-gray-500">{t('अभ्यास प्रश्न बैंक', 'Practice question bank')}</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-800 py-12 mb-0">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white text-center mb-8">{t('छात्रों का भरोसा', 'Trusted by Students')}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const liveVal = stat.live ? liveCounts[stat.live] : null
              const countVal = stat.count === 'articles' ? articleCount : stat.count === 'mcqs' ? mcqCount : null
              const display = liveVal != null ? fmtCount(liveVal) : countVal != null ? countVal.toLocaleString('en-IN') : stat.num
              return (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 mx-auto bg-white/15 rounded-xl flex items-center justify-center mb-3">
                    <stat.icon size={24} className="text-white" />
                  </div>
                  <div className="text-3xl font-extrabold text-white mb-1 flex items-center justify-center gap-1.5">
                    {display}
                    {liveVal != null && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                      </span>
                    )}
                  </div>
                  <div className="text-blue-200 text-sm">{t(stat.hi, stat.en)}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* YouTube Videos Section — scrollable ribbons */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{t('YouTube वीडियो लेक्चर', 'YouTube Video Lectures')}</h2>
          <a href="https://www.youtube.com/@gyrussulcus1908" target="_blank" rel="noopener noreferrer" className="text-red-500 font-medium text-sm flex items-center gap-1 hover:underline">
            {t('चैनल देखें', 'Visit Channel')} <ArrowRight size={14} />
          </a>
        </div>

        <VideoRibbon
          title={t('🆕 नवीनतम वीडियो', '🆕 Latest Videos')}
          videos={liveLatest ?? latestVideos}
          t={t}
        />
        <VideoRibbon
          title={t('🔥 सर्वाधिक देखे गए', '🔥 Most Watched')}
          videos={mostViewedVideos}
          t={t}
        />
      </section>

      {/* Articles Ribbon — scrollable headings */}
      {homeArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{t('📝 नवीनतम लेख', '📝 Latest Articles')}</h2>
            <Link href="/articles" className="text-brand-500 font-medium text-sm flex items-center gap-1 hover:underline">
              {t('सभी लेख', 'All Articles')} <ArrowRight size={14} />
            </Link>
          </div>
          <ArticleRibbon articles={homeArticles} t={t} />
        </section>
      )}

      {/* ===== GYRUS SULCUS STORE (hidden until launched) ===== */}
      {STORE_LAUNCHED && (
      <section style={{ background: 'linear-gradient(135deg, #fff7ed 0%, #fef3c7 40%, #fde68a 70%, #fed7aa 100%)' }} className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
              <ShoppingCart size={13} /> {t('नया', 'New')}
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
              🛒 {t('Gyrus Sulcus स्टोर', 'Gyrus Sulcus Store')}
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto text-sm">
              {t('अध्ययन सामग्री और मर्चेंडाइज़ — सीधे Dharmendra Sir से', 'Study material & merchandise — directly from Dharmendra Sir')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Study Material */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center">
                  <GraduationCap size={18} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{t('📚 अध्ययन सामग्री', '📚 Study Material')}</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {studyItems.map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100 hover:shadow-md hover:-translate-y-0.5 transition-all group flex flex-col gap-2">
                    <div className="text-3xl">{item.emoji}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm leading-tight">{t(item.hi, item.en)}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{t(item.descHi, item.descEn)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <span className="text-brand-600 font-extrabold text-base">{item.price}</span>
                      <a href="#" className="text-xs font-semibold bg-brand-500 text-white px-3 py-1.5 rounded-lg hover:bg-brand-600 transition-colors flex items-center gap-1">
                        <Tag size={11} /> {t('खरीदें', 'Buy Now')}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Merchandise */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
                  <ShoppingCart size={18} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{t('🎁 मर्चेंडाइज़', '🎁 Merchandise')}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
                {merchItems.map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-2">
                    <div className="text-3xl">{item.emoji}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm leading-tight">{t(item.hi, item.en)}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{t(item.descHi, item.descEn)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <span className="text-amber-600 font-extrabold text-base">{item.price}</span>
                      <a href="#" className="text-xs font-semibold bg-amber-500 text-white px-3 py-1.5 rounded-lg hover:bg-amber-600 transition-colors flex items-center gap-1">
                        <Tag size={11} /> {t('खरीदें', 'Buy')}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-10">
            <Link href="/store" className="inline-flex items-center gap-2 px-8 py-3.5 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gray-800 transition-colors shadow-lg text-sm">
              <ShoppingCart size={18} />
              {t('पूरा स्टोर देखें', 'View Full Store')}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* WhatsApp Contact Bar */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <Phone size={22} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{t('WhatsApp पर संपर्क करें', 'Contact on WhatsApp')}</h3>
              <p className="text-sm text-gray-600">{t('किसी भी प्रश्न के लिए सीधे WhatsApp करें', 'WhatsApp us directly for any questions')}</p>
            </div>
          </div>
          <a href="https://wa.me/917597647088" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors shadow-sm">
            <Phone size={18} /> 7597647088
          </a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">{t('क्यों चुनें Gyrus Sulcus?', 'Why Choose Gyrus Sulcus?')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-14 h-14 mx-auto bg-brand-500 rounded-xl flex items-center justify-center mb-4"><f.icon size={26} /></div>
                <h3 className="font-bold text-lg mb-2">{f.icon === FileDown ? <Link href="/downloads" className="underline underline-offset-4">{t(f.hi, f.en)}</Link> : t(f.hi, f.en)}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t(f.descHi, f.descEn)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
