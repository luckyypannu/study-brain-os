import { useState, useEffect } from 'react'
import TaskItem from '../components/TaskItem'

const CATEGORIES = ['Study', 'Assignment', 'Exam', 'Personal']
const PRIORITIES  = ['High', 'Medium', 'Low']
const FILTERS     = ['All', 'Pending', 'Completed']

// Generate a simple unique id
const uid = () => Math.random().toString(36).slice(2, 9)

export default function Tasks() {
  const [tasks,      setTasks]      = useState([])
  const [search,     setSearch]     = useState('')
  const [filter,     setFilter]     = useState('All')
  const [showForm,   setShowForm]   = useState(false)

  // Form state
  const [title,    setTitle]    = useState('')
  const [category, setCategory] = useState('Study')
  const [priority, setPriority] = useState('Medium')
  const [dueDate,  setDueDate]  = useState('')

  // ── Load from localStorage on mount ────────────
  useEffect(() => {
    try {
      setTasks(JSON.parse(localStorage.getItem('studybrain_tasks') || '[]'))
    } catch { setTasks([]) }
  }, [])

  // ── Save to localStorage on every change ────────
  useEffect(() => {
    localStorage.setItem('studybrain_tasks', JSON.stringify(tasks))
  }, [tasks])

  // ── Keyboard shortcut: Escape closes form ───────
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setShowForm(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // ── Add task ─────────────────────────────────────
  function addTask(e) {
    e.preventDefault()
    if (!title.trim()) return

    const newTask = {
      id:          uid(),
      title:       title.trim(),
      category,
      priority,
      dueDate:     dueDate || null,
      completed:   false,
      createdAt:   new Date().toISOString(),
      completedAt: null,
    }

    setTasks(prev => [newTask, ...prev])
    setTitle('')
    setDueDate('')
    setShowForm(false)
  }

  // ── Toggle task completion ───────────────────────
  function toggleTask(id) {
    setTasks(prev => prev.map(t =>
      t.id === id
        ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
        : t
    ))
  }

  // ── Delete task ──────────────────────────────────
  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  // ── Filtered + searched tasks ────────────────────
  const visible = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
    const matchFilter =
      filter === 'All'       ? true :
      filter === 'Completed' ? t.completed :
      /* Pending */             !t.completed
    return matchSearch && matchFilter
  })

  const completedCount = tasks.filter(t => t.completed).length

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-5">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-zinc-100">My Tasks</h2>
          <p className="text-xs text-zinc-600 mt-0.5">
            {completedCount}/{tasks.length} completed
          </p>
        </div>
        <button
          onClick={() => setShowForm(s => !s)}
          className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-medium px-3.5 py-2 rounded-xl transition-colors active:scale-95"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Task
        </button>
      </div>

      {/* ── Add Task Form ── */}
      {showForm && (
        <div className="bg-[#141414] border border-violet-600/30 rounded-2xl p-4 space-y-3 animate-slide-up">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">New Task</p>

          {/* Title input */}
          <input
            autoFocus
            type="text"
            placeholder="Task title…"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask(e)}
            className="w-full bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-600/50 transition-colors"
          />

          {/* Category + Priority + Due date */}
          <div className="grid grid-cols-3 gap-2">
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none focus:border-violet-600/50 cursor-pointer"
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>

            <select
              value={priority}
              onChange={e => setPriority(e.target.value)}
              className="bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none focus:border-violet-600/50 cursor-pointer"
            >
              {PRIORITIES.map(p => <option key={p}>{p}</option>)}
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none focus:border-violet-600/50 cursor-pointer"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs text-zinc-500 hover:text-zinc-300 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={addTask}
              disabled={!title.trim()}
              className="text-xs font-medium bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl transition-colors active:scale-95"
            >
              Add Task
            </button>
          </div>
        </div>
      )}

      {/* ── Search + Filter ── */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search tasks…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#141414] border border-[#2A2A2A] rounded-xl pl-8 pr-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-[#3F3F46] transition-colors"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex bg-[#141414] border border-[#2A2A2A] rounded-xl p-0.5 gap-0.5">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-150 ${
                filter === f
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── Task list ── */}
      <div className="space-y-2">
        {visible.length === 0 ? (
          <EmptyState filter={filter} search={search} onAdd={() => setShowForm(true)} />
        ) : (
          visible.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>
    </div>
  )
}

// ── Empty state component ───────────────────────────
function EmptyState({ filter, search, onAdd }) {
  const msg =
    search        ? `No tasks match "${search}"` :
    filter === 'Completed' ? 'No completed tasks yet'  :
    filter === 'Pending'   ? 'No pending tasks — great job!' :
                             'No tasks yet'

  const sub =
    search || filter !== 'All'
      ? 'Try a different search or filter.'
      : 'Add your first task to get started.'

  return (
    <div className="py-14 text-center animate-fade-in">
      <div className="w-10 h-10 bg-[#1C1C1C] rounded-xl flex items-center justify-center mx-auto mb-3">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.8">
          <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
        </svg>
      </div>
      <p className="text-sm font-medium text-zinc-400 mb-1">{msg}</p>
      <p className="text-xs text-zinc-600 mb-4">{sub}</p>
      {!search && filter === 'All' && (
        <button onClick={onAdd} className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
          + Add task
        </button>
      )}
    </div>
  )
}