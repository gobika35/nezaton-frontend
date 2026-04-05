export default function LeadsPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          Leads & Conversations
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          View conversations captured by your AI automation.
        </p>
      </div>


      {/* TABLE */}
      <div className="bg-[#141416] rounded-xl overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-[#101012] text-[#7a7a7a]">
            <tr>
              <th className="text-left px-6 py-4">Customer</th>
              <th className="text-left px-6 py-4">Platform</th>
              <th className="text-left px-6 py-4">Message</th>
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
                Website
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Do you offer pricing plans?
              </td>

              <td className="px-6 py-4 text-[#cfcfcf]">
                Lead Captured
              </td>

              <td className="px-6 py-4 text-[#5a5a5a]">
                2 min ago
              </td>
            </tr>


            <tr className="border-t border-white/5">
              <td className="px-6 py-4 text-[#cfcfcf]">
                Emily
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Instagram
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Is this product available?
              </td>

              <td className="px-6 py-4 text-[#cfcfcf]">
                Responded
              </td>

              <td className="px-6 py-4 text-[#5a5a5a]">
                10 min ago
              </td>
            </tr>


            <tr className="border-t border-white/5">
              <td className="px-6 py-4 text-[#cfcfcf]">
                Michael
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                WhatsApp
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                I want more details about your service
              </td>

              <td className="px-6 py-4 text-[#cfcfcf]">
                New
              </td>

              <td className="px-6 py-4 text-[#5a5a5a]">
                25 min ago
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  )
}