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
        `${process.env.NEXT_PUBLIC_API_URL}/products/instagram-bot`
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
          Instagram DM AI
        </h1>

        <p className="text-[#8a8a8a] max-w-2xl mb-10">
          Turn Instagram conversations into real business opportunities.
          Instagram DM AI automatically responds to incoming messages,
          answers common questions and guides customers toward actions
          like purchases, bookings or inquiries without requiring your
          team to manually manage every conversation.
        </p>

        <div className="flex gap-6">

          <Link
            href="/demo/instagram-ai"
            className="bg-[#101012] px-8 py-3 rounded-full text-[#a0a0a0] hover:bg-[#1a1a1c]"
          >
            View Live Demo
          </Link>

          <Link
            href="/pricing"
            className="bg-[#18181b] px-8 py-3 rounded-full text-[#cfcfcf] hover:bg-[#202023]"
          >
            Pay now
          </Link>

        </div>

      </section>


      {/* WHAT IT DOES */}
      <section className="max-w-3xl space-y-6">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Turn Instagram Messages Into Opportunities
        </h2>

        <p className="text-[#8a8a8a]">
          Instagram has become one of the most important platforms for
          businesses to communicate with customers. People ask questions,
          request information and make purchase decisions directly through
          messages.
        </p>

        <p className="text-[#8a8a8a]">
          Instagram DM AI ensures your business never misses these
          opportunities. It automatically replies to messages, provides
          helpful information and keeps conversations moving forward so
          customers receive immediate responses even when your team is
          unavailable.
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
              1. Connect Your Instagram
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Securely connect your Instagram account to activate
              AI-powered message automation.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              2. Train the AI
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Provide details about your products, services or business
              so the AI can accurately respond to customer messages.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              3. Automate Conversations
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              The AI instantly responds to messages, helping customers
              receive answers quickly without waiting for manual replies.
            </p>
          </div>

        </div>

      </section>


      {/* KEY CAPABILITIES */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Key Capabilities
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Instant DM Replies
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Automatically respond to incoming messages the moment
              customers reach out.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Lead Qualification
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Ask intelligent follow-up questions and identify potential
              customers automatically.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              24/7 Message Handling
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Continue conversations with customers even when your
              team is offline.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Business Growth Automation
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Convert social media conversations into meaningful
              business results such as leads, bookings and sales.
            </p>
          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="bg-[#141416] rounded-2xl p-16 text-center">

        <h2 className="text-2xl text-[#cfcfcf] mb-4">
          Experience Automated Instagram Conversations
        </h2>

        <p className="text-[#7a7a7a] mb-8">
          Explore the live demo to see how Instagram DM AI responds
          to messages, answers questions and helps guide customers
          toward meaningful actions.
        </p>

        <div className="flex justify-center gap-6">

          <Link
            href="/demo/instagram-ai"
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