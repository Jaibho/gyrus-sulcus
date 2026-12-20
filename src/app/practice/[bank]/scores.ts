/** Best result of each finished set ("8/10"), kept only in the student's own browser. */
export type Scores = Record<string, string>
const keyOf = (bank: string) => `gs-practice-${bank}`

export function readScores(bank: string): Scores {
  try { return JSON.parse(localStorage.getItem(keyOf(bank)) || '{}') || {} } catch { return {} }
}

export function saveScore(bank: string, set: string, score: number, total: number) {
  const all = readScores(bank)
  if (all[set] && parseInt(all[set], 10) >= score) return
  try { localStorage.setItem(keyOf(bank), JSON.stringify({ ...all, [set]: `${score}/${total}` })) } catch { /* storage blocked */ }
}
