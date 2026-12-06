import CurrentAffairsClient, { type CAArticle } from './CurrentAffairsClient'
import { getAllArticles, toSummary } from '@/lib/content'

// Server-rendered so every story's title, link, date and summary is in the HTML.
// The newest 60 stories are listed here; older ones are in the paginated
// archive at /articles (plain links, readable without JavaScript).
export const revalidate = 600
const SHOW = 60

export default async function CurrentAffairsPage() {
  const all = await getAllArticles()
  return <CurrentAffairsClient initial={all.slice(0, SHOW).map(toSummary) as CAArticle[]} total={all.length} />
}
