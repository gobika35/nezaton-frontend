export default function AccountPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          Account Settings
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Manage your personal information and account security.
        </p>
      </div>


      {/* PROFILE */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Profile Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Full Name"
            className="bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
          />

        </div>

      </div>


      {/* PASSWORD */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Change Password
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="password"
            placeholder="Current Password"
            className="bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
          />

          <input
            type="password"
            placeholder="New Password"
            className="bg-[#101012] px-4 py-3 rounded-lg text-[#cfcfcf] outline-none text-sm"
          />

        </div>

      </div>


      {/* NOTIFICATIONS */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Notifications
        </h2>

        <div className="flex items-center gap-3">

          <input type="checkbox" />

          <span className="text-sm text-[#cfcfcf]">
            Email notifications for new leads
          </span>

        </div>

      </div>


      {/* SAVE */}
      <button className="bg-[#18181b] px-6 py-3 rounded-lg text-[#cfcfcf] text-sm">
        Save Changes
      </button>

    </div>
  )
}