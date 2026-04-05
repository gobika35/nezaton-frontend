import Link from "next/link"

export default function DocsPage() {
  return (
    <main className="container-main space-y-24">

      {/* HERO */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Getting Started With Nezaton
        </h1>

        <p className="text-[#8a8a8a]">
          This guide helps you quickly understand how to connect,
          configure and launch AI automation for your business.
          Each product has its own setup path, but the process
          remains simple and fast.
        </p>

      </section>


      {/* QUICK START STEPS */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Quick Start
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              1. Create Your Account
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Sign up and access the Nezaton dashboard where
              all AI products can be managed in one place.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              2. Connect Your Platform
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Link your website, Instagram account, WhatsApp
              or email inbox depending on the product you want
              to activate.
            </p>
          </div>


          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-3 font-medium">
              3. Activate AI Automation
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Configure your AI assistant and start automating
              conversations with customers instantly.
            </p>
          </div>

        </div>

      </section>


      {/* PRODUCT GUIDES */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Product Guides
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* WEBSITE AI */}
          <Link
            href="/products/website-ai"
            className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
          >

            <h3 className="text-[#d0d0d0] text-lg mb-3">
              Website AI Chatbot
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Learn how to install the chatbot on your website,
              train it with your business information and start
              assisting visitors automatically.
            </p>

          </Link>


          {/* INSTAGRAM */}
          <Link
            href="/products/instagram-ai"
            className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
          >

            <h3 className="text-[#d0d0d0] text-lg mb-3">
              Instagram DM AI
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Discover how to connect your Instagram account
              and allow AI to manage incoming messages.
            </p>

          </Link>


          {/* WHATSAPP */}
          <Link
            href="/products/whatsapp-ai"
            className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
          >

            <h3 className="text-[#d0d0d0] text-lg mb-3">
              WhatsApp AI Assistant
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Understand how WhatsApp automation works and how
              to configure automated conversations with customers.
            </p>

          </Link>


          {/* EMAIL */}
          <Link
            href="/products/email-ai"
            className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
          >

            <h3 className="text-[#d0d0d0] text-lg mb-3">
              Email AI Automation
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Learn how to connect your email account and allow
              AI to organize conversations and draft responses.
            </p>

          </Link>

        </div>

      </section>


      {/* TROUBLESHOOTING */}
      <section className="bg-[#141416] rounded-2xl p-16">

        <h2 className="text-2xl text-[#cfcfcf] mb-6">
          Need Help With Setup?
        </h2>

        <p className="text-[#7a7a7a] mb-8 max-w-xl">
          If you experience issues connecting accounts or
          configuring automation, our support team can help
          guide you through the process.
        </p>

        <Link
          href="/contact"
          className="bg-[#18181b] px-8 py-3 rounded-full text-[#cfcfcf]"
        >
          Contact Support
        </Link>

      </section>

    </main>
  )
}