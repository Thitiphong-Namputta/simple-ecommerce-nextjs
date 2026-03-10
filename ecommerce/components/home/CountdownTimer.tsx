"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

interface CountdownTimerProps {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0")

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs font-medium text-gray-600">{label}</span>
      <div className="bg-white text-black rounded w-12 h-10 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={display}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="text-xl font-bold tabular-nums"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function CountdownTimer({
  days: initDays,
  hours: initHours,
  minutes: initMinutes,
  seconds: initSeconds,
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(
    initDays * 86400 + initHours * 3600 + initMinutes * 60 + initSeconds
  )

  useEffect(() => {
    if (remaining <= 0) return
    const id = setInterval(() => setRemaining((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(id)
  }, [remaining])

  const d = Math.floor(remaining / 86400)
  const h = Math.floor((remaining % 86400) / 3600)
  const m = Math.floor((remaining % 3600) / 60)
  const s = remaining % 60

  return (
    <div className="flex items-end gap-2">
      <TimeUnit value={d} label="Days" />
      <span className="text-xl font-bold mb-1.5">:</span>
      <TimeUnit value={h} label="Hours" />
      <span className="text-xl font-bold mb-1.5">:</span>
      <TimeUnit value={m} label="Minutes" />
      <span className="text-xl font-bold mb-1.5">:</span>
      <TimeUnit value={s} label="Seconds" />
    </div>
  )
}
