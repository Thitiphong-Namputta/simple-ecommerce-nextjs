interface SectionHeaderProps {
  label: string
  title: string
  children?: React.ReactNode
}

export default function SectionHeader({ label, title, children }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="w-4 h-9 bg-primary rounded-sm" />
        <div>
          <p className="text-primary text-sm font-semibold">{label}</p>
          <h2 className="text-2xl font-bold leading-none">{title}</h2>
        </div>
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}
