"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function AdminSidebar() {
  const pathname = usePathname()

  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={`block px-4 py-2 rounded-lg text-sm transition ${
        pathname === href
          ? "bg-[#1a1a1d] text-[#cfcfcf]"
          : "text-[#7a7a7a] hover:text-[#cfcfcf]"
      }`}
    >
      {label}
    </Link>
  )

  return (
    <aside className="w-64 min-h-screen bg-[#0f0f11] border-r border-white/5 p-6">

      {/* LOGO */}
      <div className="mb-10">
        <h2 className="text-[#cfcfcf] font-semibold text-lg">
          Nezaton Admin
        </h2>
      </div>

      {/* NAVIGATION */}
      <nav className="space-y-2">

        {link("/admin", "Overview")}

        {link("/admin/users", "Users")}

        {link("/admin/subscriptions", "Subscriptions")}

        {link("/admin/payments", "Payments")}

        {link("/admin/ai-logs", "AI Logs")}

        {link("/admin/content", "Content")}

        {link("/admin/system", "System")}

      </nav>

    </aside>
  )
}