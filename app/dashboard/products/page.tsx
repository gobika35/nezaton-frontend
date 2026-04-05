import Link from "next/link"

export default function ProductsPage() {
  return (
    <div className="space-y-10">

      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          My Products
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Manage and configure your AI automation tools.
        </p>
      </div>


      <div className="grid md:grid-cols-2 gap-6">

        <Link
          href="/dashboard/products/website-ai"
          className="bg-[#141416] p-6 rounded-xl hover:bg-[#18181b] transition"
        >
          <h2 className="text-[#cfcfcf] font-medium mb-2">
            Website AI Chatbot
          </h2>

          <p className="text-[#7a7a7a] text-sm mb-4">
            Automate conversations with visitors on your website.
          </p>

          <p className="text-xs text-[#5a5a5a]">
            Status: Active
          </p>
        </Link>


        <Link
          href="/dashboard/products/instagram-ai"
          className="bg-[#141416] p-6 rounded-xl hover:bg-[#18181b] transition"
        >
          <h2 className="text-[#cfcfcf] font-medium mb-2">
            Instagram DM AI
          </h2>

          <p className="text-[#7a7a7a] text-sm mb-4">
            Automatically respond to Instagram messages and capture leads.
          </p>

          <p className="text-xs text-[#5a5a5a]">
            Status: Connected
          </p>
        </Link>


        <Link
          href="/dashboard/products/whatsapp-ai"
          className="bg-[#141416] p-6 rounded-xl hover:bg-[#18181b] transition"
        >
          <h2 className="text-[#cfcfcf] font-medium mb-2">
            WhatsApp AI
          </h2>

          <p className="text-[#7a7a7a] text-sm mb-4">
            Manage and automate WhatsApp customer conversations.
          </p>

          <p className="text-xs text-[#5a5a5a]">
            Status: Not Connected
          </p>
        </Link>


        <Link
          href="/dashboard/products/email-ai"
          className="bg-[#141416] p-6 rounded-xl hover:bg-[#18181b] transition"
        >
          <h2 className="text-[#cfcfcf] font-medium mb-2">
            Email Auto-Responder AI
          </h2>

          <p className="text-[#7a7a7a] text-sm mb-4">
            Automatically reply to incoming emails with AI assistance.
          </p>

          <p className="text-xs text-[#5a5a5a]">
            Status: Active
          </p>
        </Link>

      </div>

    </div>
  )
}