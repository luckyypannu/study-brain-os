import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'

// ── Icons ───────────────────────────────────────────
const Icons = {
  tasks: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
    </svg>
  ),
  done: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>
    </svg>
  ),
  percent: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>
    </svg>
  ),
  focus: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
}

// Days of the week for the bar chart
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// Pie chart colors
const PIE_COLORS = ['#7C3AED', '#16A34A', '#D97706']

// Custom dark tooltip for recharts
function DarkTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1">{label}</p>
      <p className="text-zinc-100 font-semibold">{payload[0].value} tasks</p>
    </div>
  )
}

export default function Dashboard() {
  const [tasks,    setTasks]    = useState([])
  const [sessions, setSessions] = useState([])

  // Load tasks and focus sessions from localStorage on mount
  useEffect(() => {
    try {
      setTasks(JSON.parse(localStorage.getItem('studybrain_tasks') || '[]'))
      setSessions(JSON.parse(localStorage.getItem('studybrain_sessions') || '[]'))
    } catch { /* ignore parse errors */ }
  }, [])

  // ── Computed stats ──────────────────────────────
  const total     = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const pending   = total - completed
  const pct       = total > 0 ? Math.round((completed / total) * 100) : 0

  // Tasks completed per day this week (mock fills gaps with 0)
  const weekData = buildWeekData(tasks)

  // Pie data
  const pieData = [
    { name: 'Completed', value: completed || 0 },
    { name: 'Pending',   value: pending   || 0 },
  ]

  // Recent tasks (last 5, incomplete first)
  const recentTasks = [...tasks]
    .sort((a, b) => (a.completed ? 1 : -1))
    .slice(0, 5)

  const isEmpty = total === 0

  return (
    <div className="p-6 space-y-6 min-h-full">

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks"    value={total}     icon={Icons.tasks}   accent="violet" />
        <StatCard label="Completed"      value={completed} icon={Icons.done}    accent="emerald" />
        <StatCard label="Productivity"   value={`${pct}%`} icon={Icons.percent} accent="amber"
          trend={pct >= 50 ? '↑ Good' : '↓ Low'} trendUp={pct >= 50} />
        <StatCard label="Focus Sessions" value={sessions.length} icon={Icons.focus} accent="violet" />
      </div>

      {/* ── Empty state ── */}
      {isEmpty && (
        <div className="bg-[#141414] border border-[#2A2A2A] border-dashed rounded-2xl p-10 text-center animate-fade-in">
          <div className="w-12 h-12 bg-violet-600/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.5">
              <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
          </div>
          <p className="text-sm font-medium text-zinc-300 mb-1">Your dashboard is empty</p>
          <p className="text-xs text-zinc-600 mb-4">Start by adding some tasks to track your progress.</p>
          <Link to="/tasks" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-medium px-4 py-2 rounded-xl transition-colors active:scale-95">
            Add First Task →
          </Link>
        </div>
      )}

      {/* ── Charts row ── */}
      {!isEmpty && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Bar chart — 2/3 width */}
          <div className="lg:col-span-2 bg-[#141414] border border-[#2A2A2A] rounded-2xl p-5">
            <p className="text-sm font-semibold text-zinc-200 mb-1">Tasks This Week</p>
            <p className="text-xs text-zinc-600 mb-5">Completed tasks per day</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weekData} barSize={18}>
                <XAxis dataKey="day" tick={{ fill: '#52525B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#52525B', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<DarkTooltip />} cursor={{ fill: 'rgba(124,58,237,0.05)' }} />
                <Bar dataKey="count" fill="#7C3AED" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart — 1/3 width */}
          <div className="bg-[#141414] border border-[#2A2A2A] rounded-2xl p-5 flex flex-col">
            <p className="text-sm font-semibold text-zinc-200 mb-1">Breakdown</p>
            <p className="text-xs text-zinc-600 mb-4">Completed vs pending</p>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip content={({ active, payload }) =>
                    active && payload?.length
                      ? <div className="bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2 text-xs">
                          <p className="text-zinc-100 font-semibold">{payload[0].name}: {payload[0].value}</p>
                        </div>
                      : null
                  } />
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    formatter={(val) => <span style={{ color: '#71717A', fontSize: 11 }}>{val}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ── Recent tasks ── */}
      {!isEmpty && (
        <div className="bg-[#141414] border border-[#2A2A2A] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-zinc-200">Recent Tasks</p>
            <Link to="/tasks" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
              View all →
            </Link>
          </div>
          <div className="space-y-2">
            {recentTasks.map(task => (
              <div key={task.id} className="flex items-center gap-3 py-2 border-b border-[#1C1C1C] last:border-0">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${task.completed ? 'bg-emerald-500' : 'bg-zinc-700'}`} />
                <span className={`flex-1 text-sm ${task.completed ? 'line-through text-zinc-600' : 'text-zinc-300'}`}>
                  {task.title}
                </span>
                {task.category && (
                  <span className="text-[10px] text-zinc-600 font-medium">{task.category}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Build this week's bar chart data ───────────────
function buildWeekData(tasks) {
  const counts = {}
  const now = new Date()

  // Start of this week (Monday)
  const monday = new Date(now)
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7))
  monday.setHours(0, 0, 0, 0)

  tasks.forEach(task => {
    if (!task.completed || !task.completedAt) return
    const d = new Date(task.completedAt)
    if (d >= monday) {
      const key = d.toLocaleDateString('en-US', { weekday: 'short' })
      counts[key] = (counts[key] || 0) + 1
    }
  })

  return DAYS.map(day => ({ day, count: counts[day] || 0 }))
}