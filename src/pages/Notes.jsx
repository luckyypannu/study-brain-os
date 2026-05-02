import { useState, useEffect } from 'react'
import NoteCard from '../components/NoteCard'

const uid = () => Math.random().toString(36).slice(2, 9)

export default function Notes() {
  const [notes,     setNotes]     = useState([])
  const [showModal, setShowModal] = useState(false)
  const [noteTitle, setNoteTitle] = useState('')
  const [noteBody,  setNoteBody]  = useState('')

  // ── Load from localStorage ──────────────────────
  useEffect(() => {
    try {
      setNotes(JSON.parse(localStorage.getItem('studybrain_notes') || '[]'))
    } catch { setNotes([]) }
  }, [])

  // ── Save to localStorage on change ─────────────
  useEffect(() => {
    localStorage.setItem('studybrain_notes', JSON.stringify(notes))
  }, [notes])

  // ── Close modal on Escape ───────────────────────
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  function openModal()  { setShowModal(true) }
  function closeModal() { setShowModal(false); setNoteTitle(''); setNoteBody('') }

  function addNote(e) {
    e.preventDefault()
    if (!noteTitle.trim() && !noteBody.trim()) return

    setNotes(prev => [{
      id:        uid(),
      title:     noteTitle.trim(),
      body:      noteBody.trim(),
      createdAt: new Date().toISOString(),
    }, ...prev])

    closeModal()
  }

  function deleteNote(id) {
    setNotes(prev => prev.filter(n => n.id !== id))
  }

  return (
    <div className="p-6 relative min-h-full">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold text-zinc-100">Notes</h2>
          <p className="text-xs text-zinc-600 mt-0.5">{notes.length} note{notes.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* ── Empty state ── */}
      {notes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center pointer-events-auto animate-fade-in">
            <div className="w-12 h-12 bg-[#1C1C1C] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <p className="text-sm font-medium text-zinc-400 mb-1">Nothing here yet</p>
            <p className="text-xs text-zinc-600 mb-4">Capture your thoughts and ideas.</p>
            <button
              onClick={openModal}
              className="text-xs font-medium bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl transition-colors active:scale-95"
            >
              + New Note
            </button>
          </div>
        </div>
      )}

      {/* ── Masonry grid ── */}
      {notes.length > 0 && (
        <div style={{ columns: '2 280px', columnGap: '1rem' }}>
          {notes.map((note, i) => (
            <NoteCard key={note.id} note={note} onDelete={deleteNote} index={i} />
          ))}
        </div>
      )}

      {/* ── Floating Add button ── */}
      {notes.length > 0 && (
        <button
          onClick={openModal}
          className="fixed bottom-8 right-8 w-12 h-12 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl shadow-lg shadow-violet-900/40 flex items-center justify-center transition-all duration-150 active:scale-90 hover:scale-105 z-40"
          title="New note"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
      )}

      {/* ── Add Note Modal ── */}
      {showModal && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fade-in"
            onClick={closeModal}
          />

          {/* Modal card */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md animate-scale-in">
            <div className="bg-[#181818] border border-[#2A2A2A] rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-zinc-200">New Note</p>
                <button
                  onClick={closeModal}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>

              <input
                autoFocus
                type="text"
                placeholder="Title (optional)"
                value={noteTitle}
                onChange={e => setNoteTitle(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-600/50 mb-3 transition-colors"
              />

              <textarea
                placeholder="Write your note here…"
                value={noteBody}
                onChange={e => setNoteBody(e.target.value)}
                rows={6}
                className="w-full bg-[#1C1C1C] border border-[#2A2A2A] rounded-xl px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-600/50 resize-none transition-colors"
              />

              <div className="flex gap-2 justify-end mt-4">
                <button
                  onClick={closeModal}
                  className="text-xs text-zinc-500 hover:text-zinc-300 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={addNote}
                  disabled={!noteTitle.trim() && !noteBody.trim()}
                  className="text-xs font-medium bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl transition-colors active:scale-95"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}