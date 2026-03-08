interface CountdownTimerProps {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white text-black rounded px-3 py-1 min-w-[48px] text-center">
        <span className="text-xl font-bold tabular-nums">{String(value).padStart(2, "0")}</span>
      </div>
      <span className="text-xs mt-1 text-white/70">{label}</span>
    </div>
  )
}

export default function CountdownTimer({ days, hours, minutes, seconds }: CountdownTimerProps) {
  return (
    <div className="flex items-start gap-2">
      <TimeUnit value={days} label="Days" />
      <span className="text-white text-xl font-bold mt-1">:</span>
      <TimeUnit value={hours} label="Hours" />
      <span className="text-white text-xl font-bold mt-1">:</span>
      <TimeUnit value={minutes} label="Minutes" />
      <span className="text-white text-xl font-bold mt-1">:</span>
      <TimeUnit value={seconds} label="Seconds" />
    </div>
  )
}
