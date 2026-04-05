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
        `${process.env.NEXT_PUBLIC_API_URL}/products/whatsapp-bot`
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
          WhatsApp AI Assistant
        </h1>

        <p className="text-[#8a8a8a] max-w-2xl mb-10">
          Automate customer communication on WhatsApp with intelligent AI.
          The WhatsApp AI Assistant responds to messages instantly, answers
          common questions and helps businesses manage customer conversations
          efficiently without requiring constant manual replies.
        </p>

        <div className="flex gap-6">

          <Link
            href="/demo/whatsapp-ai"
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
          Smart Conversations on WhatsApp
        </h2>

        <p className="text-[#8a8a8a]">
          WhatsApp has become one of the most widely used communication
          channels for businesses. Customers prefer quick messaging instead
          of calls or emails, but responding to every message manually can
          quickly become difficult as conversations grow.
        </p>

        <p className="text-[#8a8a8a]">
          The WhatsApp AI Assistant ensures your business stays responsive
          at all times. It instantly replies to customer questions, gathers
          important information and guides conversations toward helpful
          outcomes such as support, bookings or sales inquiries.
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
              1. Connect Your WhatsApp
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Integrate your WhatsApp Business account with Nezaton to enable
              AI-powered messaging automation.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              2. Configure Business Knowledge
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Provide product details, FAQs and service information so the AI
              can accurately answer customer questions.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              3. Automate Customer Messaging
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Customers receive instant responses while your team focuses on
              more complex interactions.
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
              Instant Customer Support
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Respond to customer questions immediately without requiring
              manual replies from your team.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Automated Lead Handling
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Capture customer information and qualify inquiries through
              intelligent automated conversations.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              24/7 Availability
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Ensure customers always receive responses regardless of time
              or business hours.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Business Workflow Automation
            </h3>
            <p className="text-[#7a7a7a] text-sm">
              Reduce repetitive support work and allow your team to focus
              on higher value interactions.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="bg-[#141416] rounded-2xl p-16 text-center">

        <h2 className="text-2xl text-[#cfcfcf] mb-4">
          See WhatsApp AI In Action
        </h2>

        <p className="text-[#7a7a7a] mb-8">
          Explore the live demo to see how automated WhatsApp conversations
          improve response speed and customer experience.
        </p>

        <div className="flex justify-center gap-6">

          <Link
            href="/demo/whatsapp-ai"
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