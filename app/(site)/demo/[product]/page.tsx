"use client"

import { useState, use } from "react"
import Link from "next/link"

export default function DemoProductPage({
  params,
}: {
  params: Promise<{ product: string }>
}) {

  const { product } = use(params)
  
  const [messages, setMessages] = useState<any[]>([
    {
      role: "assistant",
      text: "Hello! I'm an AI assistant. How can I help you today?",
    },
  ])

  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  const limit = 5
  const used = messages.filter((m) => m.role === "user").length
  const limitReached = used >= limit

  async function sendMessage(text?: string) {

    const messageText = text ?? input
    if (!messageText.trim()) return
    if (limitReached) return

    const userMessage = {
      role: "user",
      text: messageText,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/demo/${product}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: messageText,
          }),
        }
      )

      const data = await res.json()

      const aiMessage = {
        role: "assistant",
        text: data.reply || "AI response unavailable.",
      }

      setMessages((prev) => [...prev, aiMessage])

    } catch {

      const errorMessage = {
        role: "assistant",
        text: "Server error. Please try again later.",
      }

      setMessages((prev) => [...prev, errorMessage])

    }

    setLoading(false)
  }

  const examplePrompts = [
    "What services do you offer?",
    "How can I contact support?",
    "Do you have pricing information?",
  ]

  return (
    <main className="container-main space-y-12">

      <section className="max-w-2xl">
        <h1 className="text-3xl text-[#cfcfcf] font-semibold mb-3 capitalize">
          {product.replace("-", " ")} Demo
        </h1>

        <p className="text-[#7a7a7a]">
          Test a simplified version of the AI conversation experience.
          Send a few messages to see how automated replies work.
        </p>
      </section>


      <section className="bg-[#141416] rounded-2xl p-6 max-w-2xl h-[420px] flex flex-col">

        <div className="flex-1 overflow-y-auto space-y-4">

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`max-w-[70%] px-4 py-3 rounded-lg text-sm ${
                msg.role === "user"
                  ? "bg-[#18181b] text-[#cfcfcf] ml-auto"
                  : "bg-[#101012] text-[#9a9a9a]"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {limitReached && (
            <div className="bg-[#101012] p-4 rounded-lg text-[#8a8a8a] text-sm">

              Demo message limit reached.

              <div className="mt-4 flex gap-3">

                <Link
                  href="/pricing"
                  className="bg-[#18181b] px-4 py-2 rounded-full text-[#cfcfcf]"
                >
                  View Pricing
                </Link>

                <Link
                  href="/signup"
                  className="bg-[#101012] px-4 py-2 rounded-full text-[#a0a0a0]"
                >
                  Get Started
                </Link>

              </div>

            </div>
          )}

        </div>


        {!limitReached && (
          <div className="text-xs text-[#6a6a6a] mt-2">
            Demo messages remaining: {limit - used}
          </div>
        )}


        {!limitReached && (
          <div className="flex gap-3 mt-3">

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              className="flex-1 bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none"
            />

            <button
              disabled={loading}
              onClick={() => sendMessage()}
              className="bg-[#18181b] px-5 rounded-lg text-[#cfcfcf]"
            >
              {loading ? "..." : "Send"}
            </button>

          </div>
        )}

      </section>


      {!limitReached && (
        <section className="max-w-2xl">

          <p className="text-[#8a8a8a] text-sm mb-3">
            Try asking:
          </p>

          <div className="flex flex-wrap gap-3">

            {examplePrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => sendMessage(prompt)}
                className="bg-[#141416] px-4 py-2 rounded-full text-sm text-[#9a9a9a] hover:bg-[#1a1a1d]"
              >
                {prompt}
              </button>
            ))}

          </div>

        </section>
      )}


      <section className="max-w-2xl">

        <p className="text-[#7a7a7a] text-sm">
          This demo shows a simplified AI conversation environment.
          The full Nezaton platform allows you to train AI with your
          business information, connect integrations and automate
          real customer conversations.
        </p>

      </section>

    </main>
  )
}