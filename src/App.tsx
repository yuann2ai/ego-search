import { useState } from 'react'
import { questions, judge, gauges } from './data'

const look: Record<string, { emoji: string; grad: string }> = {
  'ARCH-01': { emoji: '🧠', grad: 'from-indigo-300 via-sky-300 to-cyan-200' },
  'OPER-02': { emoji: '🛠️', grad: 'from-emerald-300 via-teal-200 to-lime-200' },
  'FRNT-03': { emoji: '🚀', grad: 'from-fuchsia-300 via-pink-300 to-amber-200' },
}

function readShared(): number[] {
  const r = new URLSearchParams(location.search).get('r')
  return r && /^[01]{6}$/.test(r) ? [...r].map(Number) : []
}

export default function App() {
  const [answers, setAnswers] = useState<number[]>(readShared)
  const [pro, setPro] = useState(false)
  const [copied, setCopied] = useState(false)
  const done = answers.length === questions.length
  const q = questions[answers.length]
  const result = done ? judge(answers) : null
  const progress = (answers.length / questions.length) * 100

  const reset = () => {
    history.replaceState(null, '', location.pathname)
    setAnswers([])
    setPro(false)
  }
  const share = async () => {
    await navigator.clipboard.writeText(`${location.origin}${location.pathname}?r=${answers.join('')}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 font-sans text-slate-100">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-fuchsia-600/25 blur-3xl" />

      <main className="relative mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 p-6">
        <p className="text-center text-xs font-semibold tracking-[0.3em] text-indigo-300/80">EGO ARCHITECTURE SCAN</p>

        {!result ? (
          <section key={answers.length} className="animate-fade-up space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Q{answers.length + 1}</span>
                <span>{answers.length + 1} / {questions.length}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-linear-to-r from-indigo-400 to-fuchsia-400 transition-all duration-500"
                  style={{ width: `${progress}%` }} />
              </div>
            </div>

            <h1 className="text-3xl font-bold leading-snug">{q.title}</h1>

            <div className="space-y-3">
              {q.options.map((label, i) => (
                <button key={label} onClick={() => setAnswers([...answers, i])}
                  className="group flex w-full items-center gap-4 rounded-2xl bg-white/5 p-5 text-left ring-1 ring-white/10 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/10 hover:ring-indigo-400/60 active:scale-[0.98]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold shadow-lg shadow-indigo-500/30">
                    {i === 0 ? 'A' : 'B'}
                  </span>
                  <span className="text-lg font-medium">{label}</span>
                </button>
              ))}
            </div>

            {answers.length > 0 && (
              <button onClick={() => setAnswers(answers.slice(0, -1))}
                className="text-sm text-slate-400 transition hover:text-slate-200">
                ← 이전
              </button>
            )}
          </section>
        ) : (
          <section className="animate-fade-up space-y-5 rounded-3xl bg-white/5 p-6 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl">
            <div className="space-y-2 text-center">
              <div className="text-5xl">{look[result.code].emoji}</div>
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-widest text-slate-300">
                {result.code}
              </span>
              <h1 className={`bg-linear-to-r ${look[result.code].grad} bg-clip-text text-3xl font-extrabold leading-tight text-transparent`}>
                {result.title}
              </h1>
            </div>

            <div className="space-y-3">
              {gauges(answers).map(g => (
                <div key={g.label} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">{g.label}</span>
                    <span className="font-semibold">{g.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-linear-to-r from-indigo-400 to-fuchsia-400 transition-all duration-700"
                      style={{ width: `${g.value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => setPro(!pro)}
              className="w-full rounded-2xl bg-linear-to-r from-indigo-500 to-fuchsia-500 p-4 font-semibold shadow-lg shadow-fuchsia-500/25 transition hover:brightness-110 active:scale-[0.98]">
              {pro ? '아키텍트 모드 닫기' : '🔍 아키텍트 모드 열기'}
            </button>

            {pro && (
              <div className="animate-fade-up space-y-3">
                <div className="rounded-2xl bg-rose-500/10 p-4 ring-1 ring-rose-400/30">
                  <p className="mb-1 text-xs font-bold tracking-widest text-rose-300">🐞 BUG</p>
                  <p>{result.bug}</p>
                </div>
                <div className="rounded-2xl bg-emerald-500/10 p-4 ring-1 ring-emerald-400/30">
                  <p className="mb-1 text-xs font-bold tracking-widest text-emerald-300">🩹 SYSTEM PATCH</p>
                  <p>{result.patch}</p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={share}
                className="flex-1 rounded-xl bg-white/10 p-3 text-sm font-medium transition hover:bg-white/20">
                {copied ? '복사됨 ✓' : '🔗 링크 복사'}
              </button>
              <button onClick={reset}
                className="flex-1 rounded-xl bg-white/10 p-3 text-sm font-medium transition hover:bg-white/20">
                ↺ 다시 하기
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}