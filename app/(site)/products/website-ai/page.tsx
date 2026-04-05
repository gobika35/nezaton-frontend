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
        `${process.env.NEXT_PUBLIC_API_URL}/products/website-bot`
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
          Website AI Chatbot
        </h1>

        <p className="text-[#8a8a8a] max-w-2xl mb-10">
          Transform your website into an intelligent assistant that interacts
          with visitors in real time. The Website AI Chatbot answers questions,
          provides helpful information and captures leads automatically,
          allowing your business to respond to customers 24/7 without requiring
          a human operator online.
        </p>

        <div className="flex gap-6">

          <Link
            href="/demo/website-ai"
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
          What the Website AI Chatbot Does
        </h2>

        <p className="text-[#8a8a8a]">
          When visitors arrive on your website, they often need quick answers
          before making a decision. Many businesses lose potential customers
          simply because responses are delayed or unavailable.
        </p>

        <p className="text-[#8a8a8a]">
          The Website AI Chatbot works as a virtual assistant for your business.
          It communicates with visitors, understands their questions and
          delivers accurate responses instantly. Instead of leaving your site,
          visitors stay engaged, explore your offerings and move closer to
          becoming customers.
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
              1. Add to Your Website
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Install a lightweight script on your website and the chatbot
              instantly becomes available for visitors.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              2. Train With Your Content
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              The AI learns from your website pages, documents and FAQs,
              enabling it to provide relevant and accurate responses.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              3. Assist Visitors Automatically
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              The chatbot interacts with visitors in real time, helping them
              find products, services or important information instantly.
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
              24/7 Customer Conversations
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Engage with visitors at any time of the day and ensure no
              customer inquiry goes unanswered.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Lead Capture
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Automatically collect visitor details and turn conversations
              into valuable business leads.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Instant Answers
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Provide fast and accurate information about your products,
              services or policies.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Business Automation
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Reduce repetitive support tasks and allow your team to focus
              on higher value work.
            </p>
          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="bg-[#141416] rounded-2xl p-16 text-center">

        <h2 className="text-2xl text-[#cfcfcf] mb-4">
          See the Chatbot in Action
        </h2>

        <p className="text-[#7a7a7a] mb-8">
          Explore the live demo to see how the Website AI Chatbot interacts
          with visitors and responds to questions in real time.
        </p>

        <div className="flex justify-center gap-6">

          <Link
            href="/demo/website-ai"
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