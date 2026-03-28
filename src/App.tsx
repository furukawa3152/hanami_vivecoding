import { useMemo, useState } from 'react'
import type { ComponentType } from 'react'
import {
  IconBars,
  IconBody,
  IconBrain,
  IconGauge,
  IconGlass,
  IconQuestionBubble,
  IconShieldAlert,
  IconSpark,
} from './components/Icons'
import {
  DRUNK_CAUTION_HEAVY_NOTE,
  DRUNK_CAUTION_HEAVY_THRESHOLD,
  DRUNK_CAUTION_INTRO,
  DRUNK_CAUTION_ITEMS,
  DRUNK_CAUTION_THRESHOLD,
} from './data/caution'
import {
  CHOICE_LABELS,
  QUESTIONS,
  QUESTION_GROUPS,
  type QuestionGroup,
} from './data/questions'
import {
  groupAverages,
  groupHebe,
  heberekeScore,
  levelForScore,
} from './lib/score'
import './App.css'

type Screen = 'landing' | 'quiz' | 'result'

const GROUP_ORDER: QuestionGroup[] = ['body', 'cognition', 'mood']

const GROUP_ICONS: Record<
  QuestionGroup,
  ComponentType<{ className?: string }>
> = {
  body: IconBody,
  cognition: IconBrain,
  mood: IconSpark,
}

function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => Array.from({ length: QUESTIONS.length }, () => null),
  )

  const current = QUESTIONS[index]
  const currentValue = answers[index]
  const canNext =
    currentValue !== null &&
    (index < QUESTIONS.length - 1 || answers.every((a) => a !== null))

  const result = useMemo(() => {
    if (!answers.every((a): a is number => a !== null)) return null
    const score = heberekeScore(answers)
    const level = levelForScore(score)
    const avgs = groupAverages(answers)
    return { score, level, avgs }
  }, [answers])

  function resetQuiz() {
    setIndex(0)
    setAnswers(Array.from({ length: QUESTIONS.length }, () => null))
  }

  function startQuiz() {
    resetQuiz()
    setScreen('quiz')
  }

  function selectChoice(value: number) {
    setAnswers((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  function goNext() {
    if (index < QUESTIONS.length - 1) {
      setIndex((i) => i + 1)
    } else if (answers.every((a): a is number => a !== null)) {
      setScreen('result')
    }
  }

  function goBack() {
    if (index > 0) setIndex((i) => i - 1)
  }

  const showDrunkCaution =
    result !== null && result.score >= DRUNK_CAUTION_THRESHOLD
  const showHeavyNote =
    result !== null && result.score >= DRUNK_CAUTION_HEAVY_THRESHOLD

  return (
    <div className="app">
      <header className="header">
        <div className="header__brand">
          <IconGlass className="header__icon" />
          <div className="header__text">
            <p className="header__eyebrow">ざっくり自己申告</p>
            <h1 className="header__title">へべれけ度メーター</h1>
          </div>
        </div>
      </header>

      {screen === 'landing' && (
        <main className="main landing">
          <p className="lead">
            <strong>7問</strong>
            に答えたら、いまの状態を
            <strong>0〜10</strong>
            の
            <strong>へべ</strong>
            で出します。飲みの場の
            <strong>ネタ・自己チェック</strong>
            向けです。
          </p>
          <aside className="disclaimer" role="note">
            <strong>注意：</strong>
            医学的・法的な数値じゃないです。運転とか大事な判断には使わないでね。
          </aside>
          <button type="button" className="btn btn--primary" onClick={startQuiz}>
            はじめる
          </button>
        </main>
      )}

      {screen === 'quiz' && current && (
        <main className="main quiz">
          <div className="quiz__heading">
            <IconQuestionBubble className="quiz__icon" />
            <p className="progress" aria-live="polite">
              質問 {index + 1} / {QUESTIONS.length}
            </p>
          </div>
          <fieldset className="fieldset">
            <legend className="question">{current.text}</legend>
            <div className="choices" role="radiogroup" aria-label={current.text}>
              {CHOICE_LABELS.map((label, value) => (
                <label
                  key={label}
                  className={`choice ${
                    currentValue === value ? 'choice--active' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name={`q-${current.id}`}
                    value={value}
                    checked={currentValue === value}
                    onChange={() => selectChoice(value)}
                  />
                  <span className="choice__label">{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={goBack}
              disabled={index === 0}
            >
              戻る
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={goNext}
              disabled={!canNext}
            >
              {index < QUESTIONS.length - 1 ? '次へ' : '結果を見る'}
            </button>
          </div>
        </main>
      )}

      {screen === 'result' && result && (
        <main className="main result" aria-live="polite">
          <div className="score-card">
            <div className="score-card__head">
              <IconGauge className="score-card__icon" />
              <p className="score-card__label">へべれけ度</p>
            </div>
            <div className="score-card__value-row" aria-label={`${result.score}へべ`}>
              <p className="score-card__value">{result.score}</p>
              <p className="score-card__unit">へべ</p>
            </div>
          </div>
          <section className="level-section" aria-labelledby="level-heading">
            <h2 id="level-heading" className="level-section__name">
              {result.level.name}
            </h2>
            <p className="level-section__desc">{result.level.description}</p>
          </section>

          {showDrunkCaution && (
            <section
              className="caution"
              aria-labelledby="caution-heading"
            >
              <div className="caution__head">
                <IconShieldAlert className="caution__icon" />
                <h3 id="caution-heading" className="caution__title">
                  酔ってるなら気をつけて
                </h3>
              </div>
              <p className="caution__intro">{DRUNK_CAUTION_INTRO}</p>
              {showHeavyNote && (
                <p className="caution__heavy">{DRUNK_CAUTION_HEAVY_NOTE}</p>
              )}
              <ul className="caution__list">
                {DRUNK_CAUTION_ITEMS.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="breakdown" aria-labelledby="breakdown-heading">
            <div className="breakdown__head">
              <IconBars className="breakdown__icon" />
              <h3 id="breakdown-heading" className="breakdown__title">
                内訳（カテゴリ別のざっくり）
              </h3>
            </div>
            <ul className="breakdown__list">
              {GROUP_ORDER.map((g) => {
                const GIcon = GROUP_ICONS[g]
                return (
                  <li key={g} className="breakdown__item">
                    <div className="breakdown__row">
                      <span className="breakdown__label">
                        <GIcon className="breakdown__glyph" />
                        {QUESTION_GROUPS[g].label}
                      </span>
                      <span className="breakdown__pct">
                        {groupHebe(result.avgs[g])}
                        <span className="breakdown__hebe-unit">へべ</span>
                      </span>
                    </div>
                    <div
                      className="breakdown__bar"
                      role="meter"
                      aria-valuemin={0}
                      aria-valuemax={10}
                      aria-valuenow={groupHebe(result.avgs[g])}
                      aria-label={`${QUESTION_GROUPS[g].label} ${groupHebe(result.avgs[g])}へべ`}
                    >
                      <span
                        className="breakdown__fill"
                        style={{
                          width: `${groupHebe(result.avgs[g]) * 10}%`,
                        }}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
          <aside className="disclaimer disclaimer--compact">
            あくまで自己申告ベース。きつかったら無理せず休もう。
          </aside>
          <div className="actions actions--result">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                resetQuiz()
                setScreen('landing')
              }}
            >
              トップへ
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                resetQuiz()
                setScreen('quiz')
              }}
            >
              もう一回
            </button>
          </div>
        </main>
      )}

      <footer className="footer">
        <small>へべれけ度メーター — データはこのブラウザの中だけ</small>
      </footer>
    </div>
  )
}

export default App
