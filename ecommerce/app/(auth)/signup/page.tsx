import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { ShoppingBag, ShoppingCart, Package, Tag } from "lucide-react"
import Link from "next/link"
import SignupForm from "@/components/auth/SignupForm"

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

          <SignupForm />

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
