export default function BillingPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-[#cfcfcf] font-semibold mb-2">
          Billing & Subscription
        </h1>

        <p className="text-[#7a7a7a] text-sm">
          Manage your subscription and payment details.
        </p>
      </div>


      {/* CURRENT PLAN */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Current Plan
        </h2>

        <div className="flex items-center justify-between">

          <div>
            <p className="text-[#cfcfcf] font-medium">
              Professional Plan
            </p>

            <p className="text-[#7a7a7a] text-sm">
              $29 / month
            </p>
          </div>

          <button className="bg-[#18181b] px-5 py-2 rounded-lg text-[#cfcfcf] text-sm">
            Upgrade Plan
          </button>

        </div>

      </div>


      {/* PAYMENT METHOD */}
      <div className="bg-[#141416] p-6 rounded-xl space-y-4">

        <h2 className="text-[#cfcfcf] font-medium">
          Payment Method
        </h2>

        <div className="flex items-center justify-between">

          <div>
            <p className="text-[#cfcfcf]">
              Visa ending in 4242
            </p>

            <p className="text-[#7a7a7a] text-sm">
              Expires 12/2027
            </p>
          </div>

          <button className="bg-[#18181b] px-5 py-2 rounded-lg text-[#cfcfcf] text-sm">
            Update
          </button>

        </div>

      </div>


      {/* INVOICES */}
      <div className="bg-[#141416] p-6 rounded-xl">

        <h2 className="text-[#cfcfcf] font-medium mb-6">
          Billing History
        </h2>

        <div className="space-y-4 text-sm">

          <div className="flex justify-between text-[#7a7a7a]">
            <span>April 2026</span>
            <span>$29 Paid</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>March 2026</span>
            <span>$29 Paid</span>
          </div>

          <div className="flex justify-between text-[#7a7a7a]">
            <span>February 2026</span>
            <span>$29 Paid</span>
          </div>

        </div>

      </div>


      {/* CANCEL */}
      <div className="bg-[#141416] p-6 rounded-xl flex items-center justify-between">

        <p className="text-[#7a7a7a] text-sm">
          Cancel your subscription at any time.
        </p>

        <button className="bg-[#18181b] px-5 py-2 rounded-lg text-[#cfcfcf] text-sm">
          Cancel Subscription
        </button>

      </div>

    </div>
  )
}