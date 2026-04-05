"use client"

import { useState } from "react"

type Product = {
  slug: string
  name: string
  oneTimePrice: number
  monthlyPrice: number
  description: string
}

export default function PricingPage() {

  const [loading, setLoading] = useState<string | null>(null)

  const products: Product[] = [
    {
      slug: "website-ai",
      name: "🌐 Website Chatbot",
      oneTimePrice: 399,
      monthlyPrice: 29,
      description:
        "Turn your website into an intelligent assistant that talks to visitors and captures leads automatically.",
    },
    {
      slug: "instagram-ai",
      name: "📸 Instagram DM AI",
      oneTimePrice: 349,
      monthlyPrice: 25,
      description:
        "Automate conversations on Instagram and instantly respond to messages from followers and customers.",
    },
    {
      slug: "whatsapp-ai",
      name: "💬 WhatsApp AI",
      oneTimePrice: 499,
      monthlyPrice: 39,
      description:
        "Provide fast and reliable customer support through WhatsApp with automated AI conversations.",
    },
    {
      slug: "email-ai",
      name: "✉️ Email Auto-Responder AI",
      oneTimePrice: 249,
      monthlyPrice: 19,
      description:
        "Automatically manage incoming emails, draft replies and keep conversations organized with AI assistance.",
    },
  ]

  async function buyNow(product: string) {

    setLoading(product)

    try {

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/payments/checkout`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product,
            type: "one-time",
          }),
        }
      )

      const data = await res.json()

      if (data.url) {
        window.location.href = data.url
      }

    } catch (err) {
      alert("Payment error")
    }

    setLoading(null)
  }

  async function subscribe(product: string) {

    setLoading(product)

    try {

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/subscriptions/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product,
          }),
        }
      )

      const data = await res.json()

      if (data.url) {
        window.location.href = data.url
      }

    } catch (err) {
      alert("Subscription error")
    }

    setLoading(null)
  }

  return (
    <main className="container-main space-y-24">

      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Simple Pricing For Powerful Automation
        </h1>

        <p className="text-[#8a8a8a]">
          Choose a flexible plan that fits your business. Start with a
          one-time purchase or use a monthly plan for continuous AI
          automation and updates.
        </p>

      </section>


      <section className="grid md:grid-cols-2 gap-10">

        {products.map((product) => (

          <div
            key={product.slug}
            className="bg-[#141416] rounded-2xl p-10 space-y-6"
          >

            <h2 className="text-xl text-[#d0d0d0] font-semibold">
              {product.name}
            </h2>

            <p className="text-[#7a7a7a] text-sm">
              {product.description}
            </p>

            <div className="space-y-2">

              <p className="text-[#cfcfcf]">
                One-time:{" "}
                <span className="font-semibold">
                  ${product.oneTimePrice}
                </span>
              </p>

              <p className="text-[#9a9a9a]">
                Monthly: ${product.monthlyPrice} / month
              </p>

            </div>

            <div className="flex gap-4 pt-2">

              <button
                onClick={() => buyNow(product.slug)}
                disabled={loading === product.slug}
                className="bg-[#101012] px-6 py-3 rounded-full text-[#a0a0a0] hover:bg-[#1a1a1c]"
              >
                {loading === product.slug ? "Loading..." : "Buy Now"}
              </button>

              <button
                onClick={() => subscribe(product.slug)}
                disabled={loading === product.slug}
                className="bg-[#18181b] px-6 py-3 rounded-full text-[#cfcfcf]"
              >
                Monthly Plan
              </button>

            </div>

          </div>

        ))}

      </section>


      <section className="bg-[#141416] rounded-2xl p-16 text-center">

        <h2 className="text-2xl text-[#cfcfcf] mb-4">
          Start Automating Your Business
        </h2>

        <p className="text-[#7a7a7a] mb-8 max-w-xl mx-auto">
          Businesses lose opportunities when conversations are delayed.
          With Nezaton AI products, every message receives an instant
          response — helping you capture more leads and improve customer
          experience.
        </p>

        <a
          href="/signup"
          className="bg-[#18181b] px-8 py-3 rounded-full text-[#cfcfcf]"
        >
          Get Started
        </a>

      </section>

    </main>
  )
}