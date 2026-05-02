import { useEffect } from 'react'
import { useTimer } from '../hooks/useTimer'

// Duration presets in minutes
const DURATIONS = [15, 25, 45, 60]

// SVG ring constants
const RADIUS    = 90
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function Focus() {
  const { timeLeft, isRunning, isDone, progress, formatted, start, pause, reset, setDuration, duration } = useTimer(25)

  // ── Log completed session to localStorage ───────
  useEffect(() => {
    if (!isDone) return
    try {
      const sessions = JSON.parse(localStorage.getItem('studybrain_sessions') || '[]')
      sessions.unshift({
        id:          Math.random().toString(36).slice(2),
        duration:    duration / 60,
        startTime:   new Date(Date.now() - duration * 1000).toISOString(),
        completedAt: new Date().toISOString(),
      })
      // Keep last 20 sessions
      localStorage.setItem('studybrain_sessions', JSON.stringify(sessions.slice(0, 20)))
    } catch { /* ignore */ }
  }, [isDone, duration])

  // ── Ring stroke color changes as time decreases ─
  const ringColor =
    progress > 0.5 ? '#7C3AED' :
    progress > 0.2 ? '#D97706' :
                     '#DC2626'

  // ── Sessions log ─────────────────────────────────
  let sessions = []
  try {
    sessions = JSON.parse(localStorage.getItem('studybrain_sessions') || '[]')
  } catch { /* ignore */ }

  // Sessions completed today
  const todaySessions = sessions.filter(s => {
    const d = new Date(s.completedAt)
    return d.toDateString() === new Date().toDateString()
  })

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)

  return (
    <div className="p-6 flex flex-col items-center min-h-full">

      {/* ── Page title row ── */}
      <div className="w-full max-w-lg mb-8">
        <p className="text-xs font-medium text-zinc-600 uppercase tracking-widest text-center">Pomodoro Timer</p>
      </div>

      {/* ── Duration selector chips ── */}
      <div className="flex gap-2 mb-10">
        {DURATIONS.map(min => {
          const isSelected = duration / 60 === min
          return (
            <button
              key={min}
              onClick={() => setDuration(min)}
              disabled={isRunning}
              className={`
                text-xs font-medium px-4 py-2 rounded-xl border transition-all duration-150 active:scale-95
                disabled:opacity-40 disabled:cursor-not-allowed
                ${isSelected
                  ? 'bg-violet-600/15 border-violet-600/40 text-violet-300'
                  : 'bg-transparent border-[#2A2A2A] text-zinc-500 hover:border-[#3F3F46] hover:text-zinc-300'
                }
              `}
            >
              {min} min
            </button>
          )
        })}
      </div>

      {/* ── Timer ring ── */}
      <div className="relative flex items-center justify-center mb-10">
        <svg width="240" height="240" viewBox="0 0 240 240">
          {/* Background track */}
          <circle
            cx="120" cy="120" r={RADIUS}
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="10"
          />
          {/* Progress arc */}
          <circle
            cx="120" cy="120" r={RADIUS}
            fill="none"
            stroke={ringColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            className="timer-ring-progress"
          />
        </svg>

        {/* Timer text overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {/* Session label */}
          <p className="text-[11px] font-medium text-zinc-600 uppercase tracking-widest mb-2">
            {isDone ? '✓ Done!' : 'Focus Session'}
          </p>

          {/* MM:SS display */}
          <p className="font-timer text-5xl font-medium text-zinc-100 tracking-tighter">
            {formatted}
          </p>

          {/* Remaining label */}
          <p className="text-[11px] text-zinc-700 mt-2 uppercase tracking-widest">
            {isDone ? 'session complete' : isRunning ? 'remaining' : 'ready'}
          </p>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex items-center gap-3 mb-10">

        {/* Reset */}
        <button
          onClick={reset}
          className="w-10 h-10 rounded-xl border border-[#2A2A2A] hover:bg-white/5 text-zinc-500 hover:text-zinc-300 flex items-center justify-center transition-all active:scale-90"
          title="Reset"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10"/>
            <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
          </svg>
        </button>

        {/* Start / Pause */}
        <button
          onClick={isRunning ? pause : start}
          disabled={isDone && timeLeft === 0}
          className={`
            flex items-center gap-2 px-8 py-3 rounded-2xl text-sm font-semibold
            transition-all duration-150 active:scale-95 shadow-lg
            ${isRunning
              ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-900/40'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-900/40'
            }
            disabled:opacity-40 disabled:cursor-not-allowed
          `}
        >
          {isRunning ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>
              Pause
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              {isDone ? 'Done' : 'Start'}
            </>
          )}
        </button>
      </div>

      {/* ── Done banner ── */}
      {isDone && (
        <div className="mb-8 flex items-center gap-2 bg-emerald-600/10 border border-emerald-600/20 rounded-xl px-4 py-3 animate-scale-in">
          <span className="text-emerald-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>
            </svg>
          </span>
          <p className="text-sm text-emerald-300 font-medium">Session complete! Great work 🎉</p>
          <button onClick={reset} className="ml-2 text-xs text-emerald-500 hover:text-emerald-300 underline">
            Reset
          </button>
        </div>
      )}

      {/* ── Today's sessions ── */}
      <div className="w-full max-w-sm">
        <p className="text-xs font-semibold text-zinc-600 uppercase tracking-wider mb-3 text-center">
          Today's Sessions ({todaySessions.length})
        </p>

        {todaySessions.length === 0 ? (
          <p className="text-xs text-zinc-700 text-center py-4">
            No sessions yet. Ready to focus?
          </p>
        ) : (
          <div className="space-y-2">
            {todaySessions.map(s => (
              <div key={s.id} className="flex items-center justify-between bg-[#141414] border border-[#2A2A2A] rounded-xl px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
                  <span className="text-xs text-zinc-400">
                    {new Date(s.completedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <span className="text-xs font-medium text-zinc-300">{s.duration} min</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}