export default function ApiPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          API & Webhooks
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Integrate Nezaton with your systems using API keys and webhooks.
        </p>
      </div>


      {/* API KEY */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          API Key
        </h2>

        <p className="text-[#7a7a7a] text-sm">
          Use this key to authenticate requests to the Nezaton API.
        </p>

        <div className="flex items-center gap-4">

          <input
            value="nezaton_sk_live_xxxxxxxxxxxxxx"
            readOnly
            className="flex-1 bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] text-sm outline-none"
          />

          <button className="bg-[#18181b] px-4 py-2 rounded-lg text-[#cfcfcf] text-sm">
            Copy
          </button>

        </div>

        <button className="text-sm text-[#7a7a7a] hover:text-[#cfcfcf]">
          Regenerate API Key
        </button>

      </div>


      {/* WEBHOOK */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Webhook Endpoint
        </h2>

        <p className="text-[#7a7a7a] text-sm">
          Send events like new conversations or leads to your server.
        </p>

        <input
          type="text"
          placeholder="https://yourserver.com/webhook"
          className="w-full bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
        />

      </div>


      {/* EVENTS */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Webhook Events
        </h2>

        <div className="space-y-2 text-sm text-[#cfcfcf]">

          <div className="flex items-center gap-3">
            <input type="checkbox" />
            New Conversation
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" />
            Lead Captured
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" />
            AI Response Generated
          </div>

        </div>

      </div>


      {/* SAVE */}
      <button className="bg-[#18181b] px-6 py-3 rounded-lg text-[#cfcfcf] text-sm">
        Save Settings
      </button>

    </div>
  )
}