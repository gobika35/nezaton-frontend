export default function SupportPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          Support Center
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Get help with your Nezaton platform and AI automation tools.
        </p>
      </div>


      {/* HELP ARTICLES */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Help Articles
        </h2>

        <div className="space-y-3 text-sm text-[#7a7a7a]">

          <div>• How to set up Website AI chatbot</div>
          <div>• Connecting Instagram DM automation</div>
          <div>• Configuring WhatsApp AI assistant</div>
          <div>• Setting up Email AI auto replies</div>

        </div>

      </div>


      {/* CONTACT SUPPORT */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Contact Support
        </h2>

        <p className="text-[#7a7a7a] text-sm">
          If you need help with your account or products, our support team
          is here to assist you.
        </p>

        <input
          type="text"
          placeholder="Subject"
          className="w-full bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
        />

        <textarea
          placeholder="Describe your issue..."
          className="w-full bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
          rows={4}
        />

        <button className="bg-[#18181b] px-6 py-3 rounded-lg text-[#cfcfcf] text-sm">
          Send Request
        </button>

      </div>


      {/* STATUS */}
      <div className="bg-[#141416] p-6 rounded-xl">

        <p className="text-[#7a7a7a] text-sm">
          Our team usually responds within one business day.
        </p>

      </div>

    </div>
  )
}