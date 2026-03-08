import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import LoginForm from "@/components/auth/LoginForm"

export default async function LoginPage() {
  const session = await auth()
  if (session) redirect("/")

  return (
    <Card className="w-full max-w-md mx-4">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">Welcome back</CardTitle>
        <CardDescription className="text-center">
          Sign in to your ShopNext account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LoginForm />
        <div className="mt-4 p-3 rounded-md bg-muted text-sm text-muted-foreground">
          <p className="font-medium mb-1">Demo credentials:</p>
          <p>alice@example.com / password123</p>
          <p>bob@example.com / password456</p>
        </div>
      </CardContent>
    </Card>
  )
}
