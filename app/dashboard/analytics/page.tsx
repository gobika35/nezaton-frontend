export default function AnalyticsPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          Analytics
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Monitor performance of your AI automation.
        </p>
      </div>


      {/* METRICS */}
      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Total Conversations
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            124
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Leads Generated
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            32
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Avg Response Time
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            2.1s
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Automation Rate
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            91%
          </p>
        </div>

      </div>


      {/* PLATFORM BREAKDOWN */}
      <div className="bg-[#141416] p-6 rounded-xl">

        <h2 className="text-[#cfcfcf] font-medium mb-6">
          Conversations by Platform
        </h2>

        <div className="space-y-4 text-sm">

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Website Chatbot</span>
            <span>58</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Instagram DM</span>
            <span>34</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>WhatsApp</span>
            <span>21</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Email</span>
            <span>11</span>
          </div>

        </div>

      </div>


      {/* NOTE */}
      <div className="bg-[#141416] p-6 rounded-xl">

        <p className="text-[#7a7a7a] text-sm">
          Analytics data helps you understand how customers interact with
          your AI systems across different platforms.
        </p>

      </div>

    </div>
  )
}