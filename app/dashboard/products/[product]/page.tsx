import Link from "next/link"
import { use } from "react"

export default function ProductPage({
  params,
}: {
  params: Promise<{ product: string }>
}) {
  const { product } = use(params)

  const productName = product.replace("-", " ")

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2 capitalize">
          {productName}
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Manage and monitor this AI automation product.
        </p>
      </div>

      {/* STATUS */}
      <div className="bg-[#141416] p-6 rounded-xl flex items-center justify-between">

        <div>
          <p className="text-[#7a7a7a] text-sm mb-1">
            Product Status
          </p>

          <p className="text-[#cfcfcf] font-medium">
            Active
          </p>
        </div>

        <button className="bg-[#18181b] px-5 py-2 rounded-lg text-[#cfcfcf] text-sm">
          Pause
        </button>

      </div>

      {/* METRICS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Conversations Today
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            24
          </p>
        </div>

        <div className="bg-[#141416] p-6 rounded-xl">
          <p className="text-[#7a7a7a] text-sm mb-2">
            Leads Captured
          </p>
          <p className="text-[#cfcfcf] text-2xl font-semibold">
            8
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

      {/* ACTIONS */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Quick Actions
        </h2>

        <div className="flex gap-4">

          <Link
            href={`/dashboard/products/${product}/settings`}
            className="bg-[#18181b] px-5 py-2 rounded-lg text-[#cfcfcf] text-sm"
          >
            Open Settings
          </Link>

          <Link
            href="/dashboard/leads"
            className="bg-[#18181b] px-5 py-2 rounded-lg text-[#cfcfcf] text-sm"
          >
            View Conversations
          </Link>

        </div>

      </div>

    </div>
  )
}