/**
 * TaskItem — single task row with checkbox, badges, and delete button
 *
 * Props:
 *  task      object  — { id, title, category, priority, dueDate, completed }
 *  onToggle  fn(id)  — toggle completion
 *  onDelete  fn(id)  — remove task
 */

// Color maps for category and priority badges
const CATEGORY_COLORS = {
  Study:      'bg-violet-600/10 text-violet-400 border-violet-600/20',
  Assignment: 'bg-blue-600/10   text-blue-400   border-blue-600/20',
  Exam:       'bg-red-600/10    text-red-400    border-red-600/20',
  Personal:   'bg-amber-600/10  text-amber-400  border-amber-600/20',
}

const PRIORITY_COLORS = {
  High:   'bg-red-500',
  Medium: 'bg-amber-500',
  Low:    'bg-emerald-500',
}

export default function TaskItem({ task, onToggle, onDelete }) {
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date()

  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-xl border
      transition-all duration-150 group animate-slide-up
      ${task.completed
        ? 'bg-[#111111] border-[#1C1C1C]'
        : 'bg-[#141414] border-[#2A2A2A] hover:border-[#3F3F46]'
      }
    `}>

      {/* Custom circular checkbox */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="task-checkbox"
      />

      {/* Task title */}
      <span className={`flex-1 text-sm leading-snug transition-colors duration-150 ${
        task.completed ? 'line-through text-zinc-600' : 'text-zinc-200'
      }`}>
        {task.title}
      </span>

      {/* Badges row */}
      <div className="flex items-center gap-2 shrink-0">

        {/* Priority dot */}
        {task.priority && (
          <span
            title={`${task.priority} priority`}
            className={`w-2 h-2 rounded-full ${PRIORITY_COLORS[task.priority] || 'bg-zinc-600'}`}
          />
        )}

        {/* Category pill */}
        {task.category && (
          <span className={`
            text-[10px] font-medium px-2 py-0.5 rounded-full border
            ${CATEGORY_COLORS[task.category] || 'bg-zinc-800 text-zinc-400 border-zinc-700'}
          `}>
            {task.category}
          </span>
        )}

        {/* Due date */}
        {task.dueDate && (
          <span className={`text-[11px] font-medium ${
            isOverdue ? 'text-red-400' : 'text-zinc-600'
          }`}>
            {formatDate(task.dueDate)}
          </span>
        )}

        {/* Delete button — visible on hover */}
        <button
          onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-red-950 text-zinc-600 hover:text-red-400 transition-all duration-150 active:scale-95"
          title="Delete task"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

// Format date as "May 3" or "May 3, 2026"
function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}