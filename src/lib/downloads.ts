import fs from 'fs'
import path from 'path'

/** Free revision PDFs. One JSON per topic (a Hindi and an English PDF each) in src/data/downloads; the PDFs themselves are
 *  built from the same JSON by tools/downloads/build_pdfs.py, so page and file always match. */
export type Bi = { hi: string; en: string }
export type Cell = string | Bi
export interface DownloadDoc {
  id: string
  title_hi: string; title_en: string
  subject: string
  summary_hi: string; summary_en: string
  as_of: string
  sections: { heading_hi: string; heading_en: string; columns: Bi[]; rows: Cell[][] }[]
  tips: Bi[]
  sources: string[]
  files: Record<'hi' | 'en', { bytes: number; pages: number }>
}
export type DownloadCard = Pick<DownloadDoc, 'id' | 'title_hi' | 'title_en' | 'subject' | 'summary_hi' | 'summary_en' | 'files'>

const DIR = path.join(process.cwd(), 'src/data/downloads')

export function getDownloads(): DownloadDoc[] {
  const files = JSON.parse(fs.readFileSync(path.join(DIR, '_files.json'), 'utf8'))
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')))
    .filter((d) => files[d.id])
    .map((d) => ({ ...d, files: files[d.id] }))
}
