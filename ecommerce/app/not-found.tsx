import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-bold mb-6">404 Not Found</h1>
      <p className="text-gray-500 mb-10">
        Your visited page not found. You may go home page.
      </p>
      <Link
        href="/"
        className="bg-[#DB4444] hover:bg-red-600 text-white px-12 py-4 rounded text-sm font-medium transition-colors"
      >
        Back to home page
      </Link>
    </div>
  )
}
