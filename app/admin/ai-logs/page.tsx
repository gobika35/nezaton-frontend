export default function AdminAiLogsPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-[#cfcfcf] mb-2">
          AI Logs
        </h1>

        <p className="text-sm text-[#7a7a7a]">
          Monitor AI conversations, responses, and system activity.
        </p>
      </div>


      {/* LOG TABLE */}
      <div className="bg-[#141416] rounded-xl overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-[#101012] text-[#7a7a7a]">
            <tr>
              <th className="text-left px-6 py-4">User</th>
              <th className="text-left px-6 py-4">Product</th>
              <th className="text-left px-6 py-4">Message</th>
              <th className="text-left px-6 py-4">AI Response</th>
              <th className="text-left px-6 py-4">Status</th>
              <th className="text-left px-6 py-4">Time</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-t border-white/5">

              <td className="px-6 py-4 text-[#cfcfcf]">
                John Smith
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Website AI
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Do you offer pricing plans?
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Yes, we offer multiple plans depending on your needs.
              </td>

              <td className="px-6 py-4 text-green-400">
                Success
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                2 min ago
              </td>

            </tr>


            <tr className="border-t border-white/5">

              <td className="px-6 py-4 text-[#cfcfcf]">
                Emily Watson
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Instagram AI
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Is your product available worldwide?
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Yes, our service is available globally.
              </td>

              <td className="px-6 py-4 text-green-400">
                Success
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                10 min ago
              </td>

            </tr>


            <tr className="border-t border-white/5">

              <td className="px-6 py-4 text-[#cfcfcf]">
                Michael Brown
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                WhatsApp AI
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Tell me about integrations
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                —
              </td>

              <td className="px-6 py-4 text-red-400">
                Error
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                15 min ago
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  )
}