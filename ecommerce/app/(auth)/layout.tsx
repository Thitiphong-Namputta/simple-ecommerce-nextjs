export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#CBE4E8] flex items-stretch">
      {children}
    </div>
  )
}
