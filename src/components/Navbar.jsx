import { useLocation } from 'react-router-dom'

// Map routes to page titles
const PAGE_TITLES = {
  '/':       'Dashboard',
  '/tasks':  'Tasks',
  '/notes':  'Notes',
  '/focus':  'Focus Timer',
}

const PAGE_SUBTITLES = {
  '/':       'Overview of your study activity',
  '/tasks':  'Manage and track your tasks',
  '/notes':  'Your personal knowledge base',
  '/focus':  'Deep work sessions',
}

export default function Navbar() {
  const location = useLocation()
  const title    = PAGE_TITLES[location.pathname]   || 'StudyBrain OS'
  const subtitle = PAGE_SUBTITLES[location.pathname] || ''

  const now = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month:   'long',
    day:     'numeric',
  })

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-[#1C1C1C] bg-[#0D0D0D] shrink-0">

      {/* Left: page title */}
      <div className="flex items-baseline gap-3">
        <h1 className="text-sm font-semibold text-zinc-100">{title}</h1>
        {subtitle && (
          <span className="text-xs text-zinc-600 hidden sm:block">{subtitle}</span>
        )}
      </div>

      {/* Right: date + status chip */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-zinc-600 hidden md:block">{now}</span>

        {/* Status dot */}
        <div className="flex items-center gap-1.5 bg-emerald-600/10 border border-emerald-600/20 rounded-full px-2.5 py-1">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-[11px] font-medium text-emerald-400">Active</span>
        </div>
      </div>
    </header>
  )
}