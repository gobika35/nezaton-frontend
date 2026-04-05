export default function AdminPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-[#cfcfcf] mb-2">
          Admin Overview
        </h1>

        <p className="text-sm text-[#7a7a7a]">
          Monitor platform activity and system health.
        </p>
      </div>


      {/* PLATFORM METRICS */}
      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-sm text-[#7a7a7a] mb-2">
            Total Users
          </p>
          <p className="text-2xl font-semibold text-[#cfcfcf]">
            1,284
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-sm text-[#7a7a7a] mb-2">
            Active Subscriptions
          </p>
          <p className="text-2xl font-semibold text-[#cfcfcf]">
            643
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-sm text-[#7a7a7a] mb-2">
            Monthly Revenue
          </p>
          <p className="text-2xl font-semibold text-[#cfcfcf]">
            $18,920
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-sm text-[#7a7a7a] mb-2">
            AI Conversations
          </p>
          <p className="text-2xl font-semibold text-[#cfcfcf]">
            24,530
          </p>
        </div>

      </div>


      {/* SYSTEM STATUS */}
      <div className="bg-[#141416] p-6 rounded-xl">

        <h2 className="text-[#cfcfcf] font-medium mb-6">
          System Status
        </h2>

        <div className="space-y-4 text-sm">

          <div className="flex justify-between text-[#7a7a7a]">
            <span>API Server</span>
            <span className="text-green-400">Operational</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>AI Processing</span>
            <span className="text-green-400">Operational</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Payments</span>
            <span className="text-green-400">Operational</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Webhook Delivery</span>
            <span className="text-green-400">Operational</span>
          </div>

        </div>

      </div>


      {/* RECENT PLATFORM ACTIVITY */}
      <div className="bg-[#141416] p-6 rounded-xl">

        <h2 className="text-[#cfcfcf] font-medium mb-6">
          Recent Platform Activity
        </h2>

        <div className="space-y-3 text-sm text-[#7a7a7a]">

          <div>New user registered</div>
          <div>Subscription upgraded</div>
          <div>New AI chatbot deployed</div>
          <div>Webhook event delivered</div>

        </div>

      </div>

    </div>
  )
}