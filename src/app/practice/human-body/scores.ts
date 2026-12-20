/** Best result of each finished set ("8/10"), kept only in the student's own browser. */
export type Scores = Record<string, string>
const KEY = 'gs-practice-human-body'

export function readScores(): Scores {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch { return {} }
}

export function saveScore(set: string, score: number, total: number) {
  const all = readScores()
  if (all[set] && parseInt(all[set], 10) >= score) return
  try { localStorage.setItem(KEY, JSON.stringify({ ...all, [set]: `${score}/${total}` })) } catch { /* storage blocked */ }
}
