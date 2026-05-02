/**
 * NoteCard — displays a single note with delete on hover
 *
 * Props:
 *  note      object  — { id, title, body, createdAt }
 *  onDelete  fn(id)
 *  index     number  — used to pick a background shade
 */

// Five subtle dark backgrounds so cards feel varied
const BG_CLASSES = [
  'note-bg-1',
  'note-bg-2',
  'note-bg-3',
  'note-bg-4',
  'note-bg-5',
]

// Matching border shades (slightly lighter than bg)
const BORDER_CLASSES = [
  'border-[#242424]',
  'border-[#221B2A]',
  'border-[#1B1E30]',
  'border-[#1B2A1E]',
  'border-[#2A2010]',
]

export default function NoteCard({ note, onDelete, index = 0 }) {
  const bg     = BG_CLASSES[index % BG_CLASSES.length]
  const border = BORDER_CLASSES[index % BORDER_CLASSES.length]

  const dateLabel = new Date(note.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day:   'numeric',
    year:  'numeric',
  })

  return (
    <div className={`
      relative ${bg} border ${border} rounded-2xl p-4
      hover:border-[#3F3F46] transition-all duration-150 group
      animate-slide-up break-inside-avoid mb-4
    `}>

      {/* Delete button — top right, show on hover */}
      <button
        onClick={() => onDelete(note.id)}
        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-950 text-zinc-600 hover:text-red-400 transition-all duration-150 active:scale-95"
        title="Delete note"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      {/* Title */}
      {note.title && (
        <h3 className="text-sm font-semibold text-zinc-100 mb-2 pr-6 leading-snug">
          {note.title}
        </h3>
      )}

      {/* Body — clamp to 5 lines */}
      {note.body && (
        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-5 whitespace-pre-wrap">
          {note.body}
        </p>
      )}

      {/* Created date */}
      <p className="text-[10px] text-zinc-700 mt-3 font-medium">{dateLabel}</p>
    </div>
  )
}