"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function DashboardSidebar() {
  const pathname = usePathname()

  const linkClass = (path: string) =>
    `px-3 py-2 rounded-lg text-sm transition ${
      pathname === path
        ? "bg-[#18181b] text-white"
        : "text-[#8a8a8a] hover:text-white"
    }`

  return (
    <aside className="w-64 bg-[#141416] h-screen p-6 flex flex-col">

      {/* LOGO */}

      <div className="text-lg font-semibold text-[#cfcfcf] mb-10">
        Nezaton
      </div>


      {/* NAVIGATION */}

      <nav className="flex flex-col gap-2">

        <Link href="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>

        <Link href="/dashboard/products" className={linkClass("/dashboard/products")}>
          My Products
        </Link>

        <Link href="/dashboard/leads" className={linkClass("/dashboard/leads")}>
          Leads / Orders
        </Link>

        <Link href="/dashboard/analytics" className={linkClass("/dashboard/analytics")}>
          Analytics
        </Link>

        <Link href="/dashboard/billing" className={linkClass("/dashboard/billing")}>
          Billing
        </Link>

        <Link href="/dashboard/api" className={linkClass("/dashboard/api")}>
          API / Webhooks
        </Link>

        <Link href="/dashboard/account" className={linkClass("/dashboard/account")}>
          Account Settings
        </Link>

        <Link href="/dashboard/support" className={linkClass("/dashboard/support")}>
          Support
        </Link>

      </nav>


      {/* FOOTER */}

      <div className="mt-auto text-xs text-[#5a5a5a]">
        Nezaton Platform
      </div>

    </aside>
  )
}