import { NavLink, useLocation } from 'react-router-dom'

// ── Nav items config ────────────────────────────────
const NAV_ITEMS = [
  {
    path: '/',
    label: 'Dashboard',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    path: '/tasks',
    label: 'Tasks',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4"/>
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
      </svg>
    ),
  },
  {
    path: '/notes',
    label: 'Notes',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
  {
    path: '/focus',
    label: 'Focus',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
]

// ── Brain logo icon ─────────────────────────────────
function BrainIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-violet-400">
      <path d="M9.5 2A2.5 2.5 0 0112 4.5v15a2.5 2.5 0 01-4.96-.44 2.5 2.5 0 01-2.96-3.08 3 3 0 01-.34-5.58 2.5 2.5 0 013.32-3.97A2.5 2.5 0 019.5 2z"/>
      <path d="M14.5 2A2.5 2.5 0 0112 4.5v15a2.5 2.5 0 004.96-.44 2.5 2.5 0 002.96-3.08 3 3 0 00.34-5.58 2.5 2.5 0 00-3.32-3.97A2.5 2.5 0 0014.5 2z"/>
    </svg>
  )
}

// ── Streak fire icon ────────────────────────────────
function FireIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-amber-400">
      <path d="M12 2c0 0-4 4-4 9 0 2.2 1.8 4 4 4s4-1.8 4-4c0-1.4-.6-2.7-1.5-3.5.3 1.2-.2 2.5-1.5 3-.7-2.5.5-5 1.5-6.5C14.5 4 15 5.5 15 7c1.2-1 2-2.5 2-4.5C17 2.5 12 2 12 2z"/>
    </svg>
  )
}

export default function Sidebar() {
  const location = useLocation()

  // Get current date for display
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month:   'short',
    day:     'numeric',
  })

  // Simple streak from localStorage (increment once per calendar day)
  const streak = getStreak()

  return (
    <aside className="w-[220px] min-h-screen flex flex-col border-r border-[#1C1C1C] bg-[#0D0D0D] shrink-0">

      {/* ── Logo ── */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-[#1C1C1C]">
        <div className="p-1.5 bg-violet-600/10 rounded-lg">
          <BrainIcon />
        </div>
        <div>
          <p className="text-xs font-semibold text-zinc-100 leading-tight">StudyBrain</p>
          <p className="text-[10px] text-zinc-600 leading-tight">OS v1.0</p>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className="text-[10px] font-medium text-zinc-600 uppercase tracking-widest px-2 mb-3">Menu</p>

        {NAV_ITEMS.map(item => {
          // Exact match for dashboard, prefix match for others
          const isActive = item.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path)

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-150 group relative
                ${isActive
                  ? 'bg-violet-600/10 text-violet-400'
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.04]'
                }
              `}
            >
              {/* Active left bar indicator */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-violet-500 rounded-full" />
              )}
              <span className={isActive ? 'text-violet-400' : 'text-zinc-600 group-hover:text-zinc-300'}>
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      {/* ── Bottom info ── */}
      <div className="px-4 py-4 border-t border-[#1C1C1C] space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-600">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          {today}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
          <FireIcon />
          <span><span className="text-amber-400 font-semibold">{streak}</span> day streak</span>
        </div>
      </div>
    </aside>
  )
}

// ── Streak helper ───────────────────────────────────
function getStreak() {
  try {
    const today   = new Date().toDateString()
    const stored  = JSON.parse(localStorage.getItem('studybrain_streak') || '{}')
    const lastDay = stored.lastDay
    const count   = stored.count || 0

    if (lastDay === today) return count

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const newCount = lastDay === yesterday.toDateString() ? count + 1 : 1

    localStorage.setItem('studybrain_streak', JSON.stringify({ lastDay: today, count: newCount }))
    return newCount
  } catch {
    return 1
  }
}