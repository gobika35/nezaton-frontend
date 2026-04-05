export default function DashboardPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <section>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          Welcome back
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Here's an overview of your automation activity.
        </p>
      </section>


      {/* STATS */}
      <section className="grid md:grid-cols-4 gap-6">

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Active Products
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            2
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Conversations Today
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            34
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Leads Captured
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            12
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Automation Rate
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            87%
          </p>
        </div>

      </section>


      {/* RECENT ACTIVITY */}
      <section className="bg-[#141416] rounded-xl p-6">

        <h2 className="text-[#cfcfcf] font-medium mb-6">
          Recent Activity
        </h2>

        <div className="space-y-4 text-sm">

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Website AI responded to a visitor</span>
            <span>2 min ago</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Instagram DM AI handled a new message</span>
            <span>10 min ago</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>New lead captured from Website AI</span>
            <span>25 min ago</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>Email AI generated a reply</span>
            <span>1 hour ago</span>
          </div>

        </div>

      </section>

    </div>
  )
}