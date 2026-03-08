import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { ShoppingBag, ShoppingCart, Package, Tag } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import LoginForm from "@/components/auth/LoginForm"

export default async function LoginPage() {
  const session = await auth()
  if (session) redirect("/")

  return (
    <div className="flex flex-1 min-h-screen">
      {/* Left: Illustration */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-[#CBE4E8] p-12">
        <div className="relative flex flex-col items-center gap-6 text-center">
          {/* Decorative icons */}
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
            <h2 className="text-2xl font-bold text-white mb-2">ShopNext</h2>
            <p className="text-white/80 text-sm max-w-xs">
              ค้นพบสินค้าคุณภาพดีในราคาที่คุ้มค่า<br />ช้อปปิ้งออนไลน์ที่ดีที่สุด
            </p>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex flex-1 items-center justify-center p-6 lg:p-12 bg-white lg:bg-transparent">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl font-bold">เข้าสู่ระบบ</CardTitle>
            <CardDescription>ยินดีต้อนรับกลับมา! กรุณาเข้าสู่ระบบ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <LoginForm />
            <div className="p-3 rounded-md bg-gray-50 border text-sm text-muted-foreground">
              <p className="font-medium mb-1 text-foreground">บัญชีทดสอบ:</p>
              <p>alice@example.com / password123</p>
              <p>bob@example.com / password456</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
