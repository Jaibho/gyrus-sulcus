export const pdfHref = (id: string, lang: 'hi' | 'en') => `/downloads/gyrus-sulcus-${id}-${lang}.pdf`
export const pdfSize = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} KB`)

const MONTHS: Record<string, string> = {
  January: 'जनवरी', February: 'फ़रवरी', March: 'मार्च', April: 'अप्रैल', May: 'मई', June: 'जून', July: 'जुलाई',
  August: 'अगस्त', September: 'सितंबर', October: 'अक्टूबर', November: 'नवंबर', December: 'दिसंबर',
}
export const monthHi = (s: string) => s.replace(/[A-Z][a-z]+/g, (m) => MONTHS[m] || m)

export const DOWNLOAD_SUBJECTS = [
  { key: 'history', hi: 'इतिहास', en: 'History' },
  { key: 'polity', hi: 'संविधान एवं राजव्यवस्था', en: 'Constitution & Polity' },
  { key: 'geography', hi: 'भूगोल', en: 'Geography' },
  { key: 'environment', hi: 'पर्यावरण', en: 'Environment' },
  { key: 'science', hi: 'विज्ञान', en: 'Science' },
  { key: 'gk', hi: 'सामान्य ज्ञान', en: 'General Knowledge' },
  { key: 'rajasthan', hi: 'राजस्थान', en: 'Rajasthan' },
] as const
