import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDownloads } from '@/lib/downloads'
import DownloadDocView from './DownloadDocView'

export const dynamicParams = false

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return getDownloads().map((d) => ({ id: d.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const d = getDownloads().find((x) => x.id === id)
  if (!d) return { title: 'Not found' }
  return {
    title: `${d.title_en} PDF`,
    description: `${d.summary_hi} ${d.summary_en}`,
    alternates: { canonical: `/downloads/${id}` },
  }
}

export default async function DownloadDocPage({ params }: Props) {
  const { id } = await params
  const doc = getDownloads().find((x) => x.id === id)
  if (!doc) notFound()
  return <DownloadDocView doc={doc} />
}
