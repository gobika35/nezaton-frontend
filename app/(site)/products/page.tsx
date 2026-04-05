"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

type Product = {
  id: string
  slug: string
  name: string
  description: string
}

export default function ProductsPage() {

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {

    async function loadProducts() {

      try {

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/products`
        )

        if (!res.ok) {
          throw new Error("Failed to load products")
        }

        const data = await res.json()

        setProducts(data)

      } catch (err: any) {

        setError(err.message)

      } finally {

        setLoading(false)

      }

    }

    loadProducts()

  }, [])



  return (
    <main className="container-main space-y-28">

      {/* HERO */}
      <section className="max-w-3xl space-y-6">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold">
          AI Assistants That Handle Customer Conversations Automatically
        </h1>

        <p className="text-[#8a8a8a]">
          Nezaton AI products help businesses respond to customers instantly,
          capture leads automatically and automate conversations across
          websites, social media and messaging platforms.
        </p>

        <div className="flex gap-4 pt-2">
          <Link
            href="/demo"
            className="bg-[#1a1a1d] text-[#d0d0d0] px-6 py-3 rounded-full text-sm"
          >
            Try Live Demo
          </Link>

          <Link
            href="/pricing"
            className="bg-[#141416] text-[#a0a0a0] px-6 py-3 rounded-full text-sm"
          >
            View Pricing
          </Link>
        </div>

      </section>


      {/* PRODUCT GRID */}
      <section className="grid md:grid-cols-2 gap-10">

        <Link
          href="/products/website-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-4">
            Website AI Chatbot
          </h2>

          <p className="text-[#7a7a7a] mb-6">
            Automatically answer visitor questions, capture leads and guide
            customers toward purchases directly from your website using AI.
          </p>

          <span className="text-[#9a9a9a] text-sm">
            Learn more →
          </span>
        </Link>


        <Link
          href="/products/instagram-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-4">
            Instagram DM AI
          </h2>

          <p className="text-[#7a7a7a] mb-6">
            Instantly reply to Instagram messages with AI, qualify potential
            customers and automatically guide conversations toward purchases.
          </p>

          <span className="text-[#9a9a9a] text-sm">
            Learn more →
          </span>
        </Link>


        <Link
          href="/products/whatsapp-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-4">
            WhatsApp AI Assistant
          </h2>

          <p className="text-[#7a7a7a] mb-6">
            Provide instant responses to customers on WhatsApp, answer common
            questions and automatically collect customer details and orders.
          </p>

          <span className="text-[#9a9a9a] text-sm">
            Learn more →
          </span>
        </Link>


        <Link
          href="/products/email-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-4">
            Email AI Automation
          </h2>

          <p className="text-[#7a7a7a] mb-6">
            Let AI read incoming emails, organize conversations and draft
            replies automatically so your team can focus on more important work.
          </p>

          <span className="text-[#9a9a9a] text-sm">
            Learn more →
          </span>
        </Link>

      </section>


      {/* HOW IT WORKS */}
      <section className="space-y-12 text-center">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          How Nezaton Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              1. Add Your Business
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Enter your business details, services, and how you want your AI assistant to respond.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              2. AI Learns Instantly
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Our AI understands your business and prepares intelligent responses for your customers.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              3. Start Capturing Leads
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Deploy your AI assistant and automatically capture leads, orders, and customer messages.
            </p>
          </div>

        </div>

      </section>



      {/* FINAL CTA */}
      <section className="text-center space-y-6">

        <h2 className="text-2xl text-[#d0d0d0] font-semibold">
          Start Automating Customer Conversations
        </h2>

        <p className="text-[#8a8a8a] max-w-xl mx-auto">
          Try the Nezaton AI demo to see how your business can automatically
          respond to customers and capture leads.
        </p>

        <Link
          href="/demo"
          className="bg-[#1a1a1d] text-[#d0d0d0] px-8 py-3 rounded-full text-sm"
        >
          Try Live Demo
        </Link>

      </section>

    </main>
  )
}