import {
  QUESTIONS,
  type QuestionGroup,
} from '../data/questions'

const MAX_RAW = QUESTIONS.length * 4

export type LevelBand = {
  min: number
  max: number
  name: string
  description: string
}

/** へべ 0〜10 の段階に対応 */
export const LEVELS: LevelBand[] = [
  {
    min: 0,
    max: 2,
    name: 'ほぼノンアル気分',
    description: 'まだ余裕っぽい。のんびりいこ。',
  },
  {
    min: 3,
    max: 4,
    name: 'ほろ酔い',
    description: 'ちょい上機嫌。ペースは自分で決めて。',
  },
  {
    min: 5,
    max: 7,
    name: 'よい酔い',
    description: 'きてるきてる。水とかちゃんと飲んで。',
  },
  {
    min: 8,
    max: 10,
    name: 'へべれけゾーン',
    description: 'かなり来てる。運転とか無茶な判断はやめて。',
  },
]

export function rawTotal(answers: number[]): number {
  return answers.reduce((a, b) => a + b, 0)
}

/** へべ 0〜10。各回答は 0〜4 の整数。 */
export function heberekeScore(answers: number[]): number {
  const total = rawTotal(answers)
  return Math.round((total / MAX_RAW) * 10)
}

export function levelForScore(score: number): LevelBand {
  const found = LEVELS.find((l) => score >= l.min && score <= l.max)
  return found ?? LEVELS[LEVELS.length - 1]
}

export function groupAverages(
  answers: number[],
): Record<QuestionGroup, number> {
  const sums: Record<QuestionGroup, { sum: number; n: number }> = {
    body: { sum: 0, n: 0 },
    cognition: { sum: 0, n: 0 },
    mood: { sum: 0, n: 0 },
  }
  QUESTIONS.forEach((q, i) => {
    const v = answers[i]
    if (v === undefined) return
    sums[q.group].sum += v
    sums[q.group].n += 1
  })
  return {
    body: sums.body.n ? sums.body.sum / sums.body.n : 0,
    cognition: sums.cognition.n ? sums.cognition.sum / sums.cognition.n : 0,
    mood: sums.mood.n ? sums.mood.sum / sums.mood.n : 0,
  }
}

/** グループ平均を 0〜10 へべに換算（表示用）。最大は各グループ内の最大点 = 4。 */
export function groupHebe(avg: number): number {
  return Math.round((avg / 4) * 10)
}
