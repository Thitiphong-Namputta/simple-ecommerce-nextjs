import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { z } from "zod"
import type { BackendAuthResponse } from "@/types"

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials)
        if (!parsed.success) return null

        try {
          const res = await fetch(
            `${process.env.BACKEND_URL}/api/v1/auth/signin`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: parsed.data.email,
                password: parsed.data.password,
              }),
              cache: "no-store",
            }
          )

          if (!res.ok) return null

          const body: BackendAuthResponse = await res.json()
          if (!body.success) return null

          return {
            id: body.data.user.id,
            name: body.data.user.name,
            email: body.data.user.email,
            backendToken: body.data.token,
          }
        } catch {
          return null
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.backendToken = user.backendToken
      }
      return token
    },
    session({ session, token }) {
      if (token.id) session.user.id = token.id as string
      if (token.backendToken) session.user.backendToken = token.backendToken as string
      return session
    },
  },
  session: {
    strategy: "jwt",
  },
})
