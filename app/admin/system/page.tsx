export default function AdminSystemPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-[#cfcfcf] mb-2">
          System Settings
        </h1>

        <p className="text-sm text-[#7a7a7a]">
          Manage platform configuration and system controls.
        </p>
      </div>


      {/* AI CONFIG */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          AI Configuration
        </h2>

        <p className="text-sm text-[#7a7a7a]">
          Configure the default AI model used across the platform.
        </p>

        <select className="w-full bg-[#101012] px-4 py-3 rounded-lg text-sm text-[#cfcfcf] outline-none">
          <option>GPT Model (Default)</option>
          <option>High Accuracy Model</option>
          <option>Fast Response Model</option>
        </select>

      </div>


      {/* API SETTINGS */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          API Settings
        </h2>

        <p className="text-sm text-[#7a7a7a]">
          Manage platform API configuration.
        </p>

        <input
          type="text"
          placeholder="API Base URL"
          className="w-full bg-[#101012] px-4 py-3 rounded-lg text-sm text-[#cfcfcf] outline-none"
        />

      </div>


      {/* SYSTEM STATUS */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          System Status
        </h2>

        <div className="space-y-2 text-sm">

          <div className="flex justify-between text-[#7a7a7a]">
            <span>API Server</span>
            <span className="text-green-400">Online</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>AI Processing</span>
            <span className="text-green-400">Operational</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Database</span>
            <span className="text-green-400">Connected</span>
          </div>

        </div>

      </div>


      {/* SAVE */}
      <button className="bg-[#18181b] px-6 py-3 rounded-lg text-sm text-[#cfcfcf]">
        Save Settings
      </button>

    </div>
  )
}