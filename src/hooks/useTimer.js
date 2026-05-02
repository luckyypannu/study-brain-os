import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * useTimer — Pomodoro-style countdown timer hook
 *
 * @param {number} initialMinutes  — starting duration in minutes (default 25)
 * @returns {object} timer controls and state
 */
export function useTimer(initialMinutes = 25) {
  const [duration,  setDurationState] = useState(initialMinutes * 60) // total seconds
  const [timeLeft,  setTimeLeft]      = useState(initialMinutes * 60)
  const [isRunning, setIsRunning]     = useState(false)
  const [isDone,    setIsDone]        = useState(false)

  // Keep a ref to the interval so we can clear it from anywhere
  const intervalRef = useRef(null)

  // Called every second while running
  const tick = useCallback(() => {
    setTimeLeft(prev => {
      if (prev <= 1) {
        // Timer finished — clear interval and mark as done
        clearInterval(intervalRef.current)
        setIsRunning(false)
        setIsDone(true)
        playBell()
        return 0
      }
      return prev - 1
    })
  }, [])

  // Start the countdown
  const start = useCallback(() => {
    if (isRunning || timeLeft === 0) return
    setIsRunning(true)
    setIsDone(false)
    intervalRef.current = setInterval(tick, 1000)
  }, [isRunning, timeLeft, tick])

  // Pause without resetting
  const pause = useCallback(() => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
  }, [])

  // Reset to the selected duration
  const reset = useCallback(() => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setIsDone(false)
    setTimeLeft(duration)
  }, [duration])

  // Change duration — only allowed when timer is stopped
  const setDuration = useCallback((minutes) => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setIsDone(false)
    const secs = minutes * 60
    setDurationState(secs)
    setTimeLeft(secs)
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => clearInterval(intervalRef.current)
  }, [])

  // Progress ratio 0→1 (used by the ring SVG)
  const progress = timeLeft / duration

  // Format MM:SS for display
  const formatted = formatTime(timeLeft)

  return { timeLeft, isRunning, isDone, progress, formatted, start, pause, reset, setDuration, duration }
}

// ── Helpers ────────────────────────────────────────

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

// Simple bell sound via Web Audio API when session completes
function playBell() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'
    osc.frequency.setValueAtTime(880, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 1)
    gain.gain.setValueAtTime(0.4, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 1.5)
  } catch {
    // Silently fail if Web Audio not available
  }
}