"use server"

import { signIn } from "@/lib/auth"
import type { BackendAuthResponse } from "@/types"

export interface SignupState {
  error?: string
  success?: boolean
}

export async function signupAction(
  _prev: SignupState,
  formData: { name: string; email: string; password: string }
): Promise<SignupState> {
  let res: Response
  try {
    res = await fetch(`${process.env.BACKEND_URL}/api/v1/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
      cache: "no-store",
    })
  } catch {
    return { error: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้" }
  }

  const body: BackendAuthResponse = await res.json()

  if (!res.ok || !body.success) {
    return { error: body.message ?? "สมัครสมาชิกไม่สำเร็จ" }
  }

  try {
    await signIn("credentials", {
      email: formData.email,
      password: formData.password,
      redirect: false,
    })
  } catch {
    // NEXT_REDIRECT or other errors — signup succeeded, user can login manually
    return { success: true }
  }

  return { success: true }
}
