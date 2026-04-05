export default function AdminUsersPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-[#cfcfcf] mb-2">
          Users
        </h1>

        <p className="text-sm text-[#7a7a7a]">
          Manage platform users and accounts.
        </p>
      </div>


      {/* USERS TABLE */}
      <div className="bg-[#141416] rounded-xl overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-[#101012] text-[#7a7a7a]">
            <tr>
              <th className="text-left px-6 py-4">User</th>
              <th className="text-left px-6 py-4">Email</th>
              <th className="text-left px-6 py-4">Plan</th>
              <th className="text-left px-6 py-4">Status</th>
              <th className="text-left px-6 py-4">Joined</th>
              <th className="text-left px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-t border-white/5">
              <td className="px-6 py-4 text-[#cfcfcf]">
                John Smith
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                john@email.com
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Pro
              </td>

              <td className="px-6 py-4 text-green-400">
                Active
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Mar 2026
              </td>

              <td className="px-6 py-4 flex gap-2">

                <button className="bg-[#1a1a1d] px-3 py-1 rounded text-xs text-[#cfcfcf]">
                  View
                </button>

                <button className="bg-[#1a1a1d] px-3 py-1 rounded text-xs text-red-400">
                  Suspend
                </button>

              </td>
            </tr>


            <tr className="border-t border-white/5">
              <td className="px-6 py-4 text-[#cfcfcf]">
                Emily Watson
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                emily@email.com
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Starter
              </td>

              <td className="px-6 py-4 text-green-400">
                Active
              </td>

              <td className="px-6 py-4 text-[#7a7a7a]">
                Feb 2026
              </td>

              <td className="px-6 py-4 flex gap-2">

                <button className="bg-[#1a1a1d] px-3 py-1 rounded text-xs text-[#cfcfcf]">
                  View
                </button>

                <button className="bg-[#1a1a1d] px-3 py-1 rounded text-xs text-red-400">
                  Suspend
                </button>

              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  )
}