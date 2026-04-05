"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

type Product = {
  name: string
  description: string
}

export default function WebsiteAIPage() {

  const [product, setProduct] = useState<Product | null>(null)

  useEffect(() => {

    async function loadProduct() {

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products/email-bot`
      )

      const data = await res.json()

      setProduct(data)

    }

    loadProduct()

  }, [])


  return (
    <main className="container-main space-y-28">

      {/* HERO */}
      <section className="bg-[#141416] rounded-3xl p-20 max-w-4xl">

        <h1 className="text-4xl font-semibold text-[#cfcfcf] mb-6">
          Email AI Automation
        </h1>

        <p className="text-[#8a8a8a] max-w-2xl mb-10">
          Manage your inbox more efficiently with AI-powered email automation.
          Email AI reads incoming messages, understands conversation context
          and prepares intelligent replies so your team can respond faster
          without spending hours managing emails.
        </p>

        <div className="flex gap-6">

          <Link
            href="/demo/email-ai"
            className="bg-[#101012] px-8 py-3 rounded-full text-[#a0a0a0]"
          >
            View Live Demo
          </Link>

          <Link
            href="/pricing"
            className="bg-[#18181b] px-8 py-3 rounded-full text-[#cfcfcf]"
          >
            Pay now
          </Link>

        </div>

      </section>


      {/* WHAT IT DOES */}
      <section className="max-w-3xl space-y-6">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          A Smarter Way to Manage Email
        </h2>

        <p className="text-[#8a8a8a]">
          Email continues to be one of the most important communication
          channels for businesses. However, reading messages, responding to
          customers and keeping conversations organized can quickly consume
          valuable time.
        </p>

        <p className="text-[#8a8a8a]">
          Email AI Automation simplifies this process by understanding
          incoming emails and generating intelligent response suggestions.
          Your team can reply faster while maintaining clear, professional
          communication with customers.
        </p>

      </section>


      {/* HOW IT WORKS */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              1. Connect Your Inbox
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Link your email account so the AI can analyze incoming
              messages and conversations.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              2. Understand Conversations
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              The AI analyzes email context and identifies the intent
              behind each message.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              3. Generate Smart Replies
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Draft responses automatically so you can review, edit
              and send replies quickly.
            </p>
          </div>

        </div>

      </section>


      {/* CAPABILITIES */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Key Capabilities
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Automated Email Replies
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Generate intelligent responses based on the context
              of each incoming message.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Inbox Organization
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Automatically categorize and organize emails to
              reduce inbox clutter.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Faster Response Time
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Improve communication speed while maintaining
              professional responses.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Productivity Automation
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Spend less time managing emails and more time
              focusing on important work.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="bg-[#141416] rounded-2xl p-16 text-center">

        <h2 className="text-2xl text-[#cfcfcf] mb-4">
          Experience Email Automation
        </h2>

        <p className="text-[#7a7a7a] mb-8">
          Explore how Email AI helps businesses manage communication
          faster and more efficiently.
        </p>

        <div className="flex justify-center gap-6">

          <Link
            href="/demo/email-ai"
            className="bg-[#101012] px-8 py-3 rounded-full text-[#a0a0a0]"
          >
            Open Demo
          </Link>

          <Link
            href="/pricing"
            className="bg-[#18181b] px-8 py-3 rounded-full text-[#cfcfcf]"
          >
            View Pricing
          </Link>

        </div>

      </section>

    </main>
  )
}