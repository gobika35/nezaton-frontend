"use client"

import { usePathname } from "next/navigation"

export default function Topbar() {
  const pathname = usePathname()

  function getTitle() {
    if (pathname === "/dashboard") return "Dashboard"
    if (pathname.startsWith("/dashboard/products")) return "Products"
    if (pathname.startsWith("/dashboard/leads")) return "Leads"
    if (pathname.startsWith("/dashboard/analytics")) return "Analytics"
    if (pathname.startsWith("/dashboard/billing")) return "Billing"
    if (pathname.startsWith("/dashboard/account")) return "Account"
    if (pathname.startsWith("/dashboard/support")) return "Support"
    return "Dashboard"
  }

  return (
    <header className="h-16 border-b border-white/5 bg-[#0f0f11] flex items-center justify-between px-8">

      {/* PAGE TITLE */}
      <h1 className="text-[#cfcfcf] text-lg font-medium">
        {getTitle()}
      </h1>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6">

        {/* NOTIFICATION */}
        <button className="text-[#7a7a7a] hover:text-[#cfcfcf] text-sm">
          Notifications
        </button>

        {/* USER */}
        <div className="flex items-center gap-3 bg-[#141416] px-4 py-2 rounded-lg">

          <div className="w-8 h-8 bg-[#1c1c1f] rounded-full flex items-center justify-center text-xs text-[#cfcfcf]">
            U
          </div>

          <span className="text-sm text-[#cfcfcf]">
            User
          </span>

        </div>

      </div>

    </header>
  )
}