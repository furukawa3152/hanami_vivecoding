export type QuestionGroup = 'body' | 'cognition' | 'mood'

export type Question = {
  id: number
  text: string
  group: QuestionGroup
}

export const QUESTION_GROUPS: Record<
  QuestionGroup,
  { label: string; short: string }
> = {
  body: { label: '体のモヤつき', short: '体' },
  cognition: { label: '頭と目', short: '頭' },
  mood: { label: '気分・自制', short: '気分' },
}

export const QUESTIONS: Question[] = [
  { id: 1, text: '顔とか体がホカホカする／だるい感じ、ある？', group: 'body' },
  { id: 2, text: 'ふらつくとか、立ちくらみする？', group: 'body' },
  { id: 3, text: '舌回んない、言い間違い増えた気がする？', group: 'cognition' },
  { id: 4, text: '「やばいかも」って薄々思ってる？', group: 'mood' },
  { id: 5, text: '視界ぼんやり、二重に見える感じある？', group: 'cognition' },
  {
    id: 6,
    text: 'テンション上がりすぎ／抑えきれない感じある？',
    group: 'mood',
  },
  { id: 7, text: '総合的に「いま酔ってるな」って感じ？', group: 'mood' },
]

/** 口語寄りの5段階 */
export const CHOICE_LABELS = [
  'ない',
  'ちょい',
  'どっちも言える',
  'あるある',
  'ガッツリ',
] as const
