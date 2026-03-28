/** このへべ以上で「酔ってるときの注意」を表示（10段階） */
export const DRUNK_CAUTION_THRESHOLD = 5

export const DRUNK_CAUTION_INTRO =
  'へべがそこそこ高めなので、酔ってる前提でひとつだけ思い出しておいてほしいことがあります。'

export const DRUNK_CAUTION_ITEMS: string[] = [
  '車はもちろん、自転車・電動キックボードもガチで危ないのでやめとこう。',
  '大事な連絡・契約・送金は「明日の自分」に任せるのが安全。',
  '無理に飲み足さず、水かお茶で一息いれよう。',
  '帰りは一人でフラフラより、タクシーや公共交通のほうが事故りにくい。',
  '気持ち悪くなったら無理せず、トイレの近くで休む・吐く準備を。',
]

/** かなり高いへべのときの追いメッセージ */
export const DRUNK_CAUTION_HEAVY_THRESHOLD = 8

export const DRUNK_CAUTION_HEAVY_NOTE =
  'かなり来てるゾーンっぽいので、運転は論外。近くの人に状況を伝えて、無理しない動き方をしてね。'
