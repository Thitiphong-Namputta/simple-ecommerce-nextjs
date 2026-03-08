import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { ShoppingBag, ShoppingCart, Package, Tag } from "lucide-react"
import Link from "next/link"

export default async function SignUpPage() {
  const session = await auth()
  if (session) redirect("/")

  return (
    <div className="flex flex-1 min-h-screen">
      {/* Left: Illustration */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-[#CBE4E8] p-12">
        <div className="relative flex flex-col items-center gap-6 text-center">
          <div className="relative w-72 h-72 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-white/20" />
            <ShoppingBag className="w-32 h-32 text-white drop-shadow-xl" />
            <div className="absolute top-6 right-6 bg-white rounded-full p-3 shadow-lg">
              <ShoppingCart className="w-8 h-8 text-primary" />
            </div>
            <div className="absolute bottom-6 left-6 bg-white rounded-full p-3 shadow-lg">
              <Package className="w-8 h-8 text-primary" />
            </div>
            <div className="absolute top-10 left-4 bg-primary rounded-full p-3 shadow-lg">
              <Tag className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Exclusive</h2>
            <p className="text-white/80 text-sm max-w-xs">
              ค้นพบสินค้าคุณภาพดีในราคาที่คุ้มค่า<br />ช้อปปิ้งออนไลน์ที่ดีที่สุด
            </p>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex flex-1 items-center justify-center p-6 lg:p-12 bg-white">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-medium mb-2">Create an account</h1>
          <p className="text-gray-500 text-sm mb-8">Enter your details below</p>

          <form className="space-y-6">
            <div className="border-b border-gray-300">
              <input
                type="text"
                placeholder="Name"
                className="w-full pb-3 text-sm outline-none placeholder-gray-400 bg-transparent"
              />
            </div>
            <div className="border-b border-gray-300">
              <input
                type="text"
                placeholder="Email or Phone Number"
                className="w-full pb-3 text-sm outline-none placeholder-gray-400 bg-transparent"
              />
            </div>
            <div className="border-b border-gray-300">
              <input
                type="password"
                placeholder="Password"
                className="w-full pb-3 text-sm outline-none placeholder-gray-400 bg-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#DB4444] hover:bg-red-600 text-white py-4 rounded text-sm font-medium transition-colors"
            >
              Create Account
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 py-4 rounded text-sm font-medium transition-colors flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Already have an account?{" "}
            <Link href="/login" className="text-gray-800 underline font-medium hover:text-[#DB4444]">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
