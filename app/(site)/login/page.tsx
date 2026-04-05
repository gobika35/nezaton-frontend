"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

export default function LoginPage() {

  const [show, setShow] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "Login failed")
        setLoading(false)
        return
      }

      // save token if backend sends one
      if (data.token) {
        localStorage.setItem("token", data.token)
      }

      // redirect after login
      window.location.href = "/dashboard"

    } catch (err) {
      setError("Server error")
    }

    setLoading(false)
  }

  return (
    <main className="container-main flex justify-center">

      <section className="bg-[#141416] rounded-2xl p-12 w-full max-w-md space-y-8">

        <div className="text-center">
          <h1 className="text-3xl text-[#cfcfcf] font-semibold mb-2">
            Welcome Back
          </h1>

          <p className="text-[#7a7a7a] text-sm">
            Sign in to manage your AI assistants and customer conversations.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#101012] px-5 py-3 rounded-lg text-[#cfcfcf] outline-none"
            required
          />

          <div className="relative">

            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#101012] px-5 py-3 rounded-lg text-[#cfcfcf] outline-none pr-12"
              required
            />

            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7a7a7a]"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>

          </div>

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#18181b] py-3 rounded-full text-[#cfcfcf]"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="text-center text-sm text-[#7a7a7a]">
          Don't have an account?{" "}
          <Link href="/signup" className="text-[#cfcfcf]">
            Create one
          </Link>
        </div>

      </section>

    </main>
  )
}