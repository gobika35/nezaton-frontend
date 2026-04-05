import Link from "next/link"

export default function DemoPage() {
  return (
    <main className="container-main space-y-24">

      {/* HERO */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Explore Interactive AI Demos
        </h1>

        <p className="text-[#8a8a8a]">
          Experience how Nezaton AI products handle real customer
          conversations. Select a demo below to see how AI automatically
          responds, guides interactions and manages messaging across
          multiple platforms.
        </p>

      </section>


      {/* DEMO GRID */}
      <section className="grid md:grid-cols-2 gap-10">

        {/* WEBSITE AI */}
        <Link
          href="/demo/website-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-3">
            Website AI Chatbot
          </h2>

          <p className="text-[#7a7a7a] text-sm">
            See how the AI chatbot interacts with website visitors,
            answers questions instantly and guides conversations
            toward useful actions such as support or lead capture.
          </p>
        </Link>


        {/* INSTAGRAM AI */}
        <Link
          href="/demo/instagram-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-3">
            Instagram DM AI
          </h2>

          <p className="text-[#7a7a7a] text-sm">
            Experience how AI automatically responds to Instagram
            direct messages and manages conversations with followers
            and potential customers.
          </p>
        </Link>


        {/* WHATSAPP AI */}
        <Link
          href="/demo/whatsapp-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-3">
            WhatsApp AI Assistant
          </h2>

          <p className="text-[#7a7a7a] text-sm">
            Test automated replies inside a WhatsApp-style conversation
            environment and see how AI can instantly assist customers.
          </p>
        </Link>


        {/* EMAIL AI */}
        <Link
          href="/demo/email-ai"
          className="bg-[#141416] p-10 rounded-2xl hover:bg-[#1a1a1d] transition"
        >
          <h2 className="text-xl text-[#d0d0d0] font-semibold mb-3">
            Email AI Automation
          </h2>

          <p className="text-[#7a7a7a] text-sm">
            Explore how AI reads incoming emails, understands context
            and generates intelligent responses to save time.
          </p>
        </Link>

      </section>


      {/* NOTE */}
      <section className="bg-[#141416] rounded-2xl p-12 max-w-3xl">

        <p className="text-[#7a7a7a] text-sm">
          These demos simulate how Nezaton AI interacts with customer
          conversations. Full automation features, integrations and
          customization options are available inside the platform
          dashboard.
        </p>

      </section>

    </main>
  )
}