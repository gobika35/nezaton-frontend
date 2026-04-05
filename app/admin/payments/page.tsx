export default function AdminPaymentsPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-[#cfcfcf] mb-2">
          Payments
        </h1>

        <p className="text-sm text-[#7a7a7a]">
          View all payment transactions across the platform.
        </p>
      </div>


      {/* PAYMENTS TABLE */}
      <div className="bg-[#141416] rounded-xl overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-[#101012] text-[#7a7a7a]">
            <tr>
              <th className="text-left px-6 py-4">User</th>
              <th className="text-left px-6 py-4">Amount</th>
              <th className="text-left px-6 py-4">Product</th>
              <th className="text-left px-6 py-4">Method</th>
              <th className="text-left px-6 py-4">Status</th>
              <th className="text-left px-6 py-4">Date</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-t border-white/5">

              <td className="px-6 py-4 text-[#cfcfcf]">
                John Smith
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                $29
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Website AI
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Visa
              </td>

              <td className="px-6 py-4 text-green-400">
                Paid
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Apr 28, 2026
              </td>

            </tr>


            <tr className="border-t border-white/5">

              <td className="px-6 py-4 text-[#cfcfcf]">
                Emily Watson
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                $25
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Instagram AI
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Mastercard
              </td>

              <td className="px-6 py-4 text-green-400">
                Paid
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Apr 25, 2026
              </td>

            </tr>


            <tr className="border-t border-white/5">

              <td className="px-6 py-4 text-[#cfcfcf]">
                Michael Brown
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                $29
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                WhatsApp AI
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Visa
              </td>

              <td className="px-6 py-4 text-red-400">
                Failed
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Apr 22, 2026
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  )
}