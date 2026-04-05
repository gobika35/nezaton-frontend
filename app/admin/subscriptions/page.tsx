export default function AdminSubscriptionsPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-[#cfcfcf] mb-2">
          Subscriptions
        </h1>

        <p className="text-sm text-[#7a7a7a]">
          Monitor all active and inactive subscriptions on the platform.
        </p>
      </div>


      {/* SUBSCRIPTIONS TABLE */}
      <div className="bg-[#141416] rounded-xl overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-[#101012] text-[#7a7a7a]">
            <tr>
              <th className="text-left px-6 py-4">User</th>
              <th className="text-left px-6 py-4">Product</th>
              <th className="text-left px-6 py-4">Plan</th>
              <th className="text-left px-6 py-4">Price</th>
              <th className="text-left px-6 py-4">Status</th>
              <th className="text-left px-6 py-4">Renewal</th>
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
                Monthly
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                $29
              </td>

              <td className="px-6 py-4 text-green-400">
                Active
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                May 12, 2026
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
                Monthly
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                $25
              </td>

              <td className="px-6 py-4 text-yellow-400">
                Pending
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                May 18, 2026
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  )
}