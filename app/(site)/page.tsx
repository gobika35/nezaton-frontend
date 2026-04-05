import Link from "next/link"

export default function Home() {
  return (
    <main className="container-main space-y-28">

      {/* HERO */}
      <section className="bg-[#141416] rounded-3xl p-20 text-center max-w-4xl mx-auto">

        <h1 className="text-5xl font-semibold text-[#cfcfcf] mb-6">
          AI Assistants That Reply, Capture Leads, and Book Customers Automatically
        </h1>

        <p className="text-[#8a8a8a] max-w-xl mx-auto mb-10">
          Nezaton automates conversations across your website, Instagram, WhatsApp, and email so you never miss a customer.
        </p>

        <div className="flex justify-center gap-6">

          <Link
            href="/demo"
            className="bg-[#101012] text-[#9a9a9a] px-8 py-3 rounded-full hover:bg-[#18181b] transition"
          >
            Try Live Demo
          </Link>

          <Link
            href="/products"
            className="bg-[#18181b] text-[#bdbdbd] px-8 py-3 rounded-full hover:bg-[#202023] transition"
          >
            Explore Products
          </Link>

        </div>

      </section>



      {/* PRODUCTS */}
      <section className="space-y-10">

        <div className="flex items-center justify-between">

          <h2 className="text-2xl text-[#cfcfcf] font-semibold">
            Explore Products
          </h2>

          <Link
            href="/products"
            className="text-[#7a7a7a] hover:text-[#bdbdbd]"
          >
            View All
          </Link>

        </div>


        <div className="grid md:grid-cols-4 gap-6">

          <Link
            href="/products/website-ai"
            className="bg-[#141416] p-8 rounded-2xl hover:bg-[#1a1a1d] transition"
          >
            <h3 className="text-[#d0d0d0] font-medium mb-3">
              Website AI Chatbot
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Instantly answer visitor questions, capture leads, and book appointments directly from your website.
            </p>
          </Link>


          <Link
            href="/products/instagram-ai"
            className="bg-[#141416] p-8 rounded-2xl hover:bg-[#1a1a1d] transition"
          >
            <h3 className="text-[#d0d0d0] font-medium mb-3">
              Instagram DM AI
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Automatically reply to Instagram messages, qualify leads, and forward important conversations.
            </p>
          </Link>


          <Link
            href="/products/whatsapp-ai"
            className="bg-[#141416] p-8 rounded-2xl hover:bg-[#1a1a1d] transition"
          >
            <h3 className="text-[#d0d0d0] font-medium mb-3">
              WhatsApp AI
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Respond to customers on WhatsApp instantly, take orders, and capture contact details automatically.
            </p>
          </Link>


          <Link
            href="/products/email-ai"
            className="bg-[#141416] p-8 rounded-2xl hover:bg-[#1a1a1d] transition"
          >
            <h3 className="text-[#d0d0d0] font-medium mb-3">
              Email AI
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Read incoming emails, generate smart replies, and organize customer conversations for you.
            </p>
          </Link>

        </div>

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



      {/* FINAL SECTION */}
      <section className="bg-[#141416] rounded-2xl p-16 text-center">

        <h2 className="text-2xl text-[#cfcfcf] mb-4">
          Turn Every Conversation Into a Customer
        </h2>

        <p className="text-[#7a7a7a] max-w-xl mx-auto">
          Nezaton connects AI assistants to your business so conversations automatically turn into leads, orders, and appointments.
        </p>

      </section>

    </main>
  )
}