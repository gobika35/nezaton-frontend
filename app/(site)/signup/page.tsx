"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SignupPage() {

  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSignup = async (e: React.FormEvent) => {

    e.preventDefault()

    setLoading(true)
    setError("")

    try {

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Signup failed")
      }

      router.push("/login")

    } catch (err: any) {

      setError(err.message)

    } finally {

      setLoading(false)

    }

  }

  return (
    <main className="container-main flex justify-center">

      <section className="bg-[#141416] rounded-2xl p-12 w-full max-w-md space-y-8">

        <div className="text-center">

          <h1 className="text-3xl text-[#cfcfcf] font-semibold mb-2">
            Create Your Account
          </h1>

          <p className="text-[#7a7a7a] text-sm">
            Create your account and start automating conversations in minutes.
          </p>

        </div>

        <form onSubmit={handleSignup} className="space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-[#101012] px-5 py-3 rounded-lg text-[#cfcfcf] outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#101012] px-5 py-3 rounded-lg text-[#cfcfcf] outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full bg-[#101012] px-5 py-3 rounded-lg text-[#cfcfcf] outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#18181b] py-3 rounded-full text-[#cfcfcf]"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        {error && (
          <p className="text-red-400 text-sm text-center">
            {error}
          </p>
        )}

        <div className="text-center text-sm text-[#7a7a7a]">

          Already have an account?{" "}
          <Link href="/login" className="text-[#cfcfcf]">
            Login
          </Link>

        </div>

      </section>

    </main>
  )
}