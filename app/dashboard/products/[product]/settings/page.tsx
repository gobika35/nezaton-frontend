import { use } from "react"

export default function ProductSettingsPage({
  params,
}: {
  params: Promise<{ product: string }>
}) {
  const { product } = use(params)

  const productName = product.replace("-", " ")

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2 capitalize">
          {productName} Settings
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Configure how this AI automation behaves.
        </p>
      </div>

      {/* KNOWLEDGE SOURCE */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Knowledge Source
        </h2>

        <input
          type="text"
          placeholder="Website URL or knowledge source"
          className="w-full bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
        />

      </div>

      {/* AI BEHAVIOR */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          AI Behavior
        </h2>

        <select className="w-full bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] text-sm outline-none">
          <option>Professional</option>
          <option>Friendly</option>
          <option>Short & Direct</option>
          <option>Detailed</option>
        </select>

      </div>

      {/* AUTOMATION */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Automation Rules
        </h2>

        <div className="flex items-center gap-3">
          <input type="checkbox" />
          <span className="text-sm text-[#cfcfcf]">
            Automatically reply to new conversations
          </span>
        </div>

      </div>

      {/* WEBHOOK */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Webhook Integration
        </h2>

        <input
          type="text"
          placeholder="Webhook URL"
          className="w-full bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
        />

      </div>

      {/* SAVE */}
      <button className="bg-[#18181b] px-6 py-3 rounded-lg text-[#cfcfcf] text-sm">
        Save Changes
      </button>

    </div>
  )
}