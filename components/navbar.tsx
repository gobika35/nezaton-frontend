"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="w-full border-b border-[#1f1f21] bg-[#0e0e10] px-10 py-4 flex items-center justify-between">

      {/* LOGO */}
      <div className="text-[15px] font-semibold text-[#cfcfcf]">
        <Link href="/">Nezaton</Link>
      </div>

      {/* CENTER NAV */}
      <div className="flex items-center gap-10 text-[14px] text-[#8a8a8a]">

        <Link href="/products" className="hover:text-[#cfcfcf] transition">
          Products
        </Link>

        <Link href="/demo" className="hover:text-[#cfcfcf] transition">
          Demo
        </Link>

        <Link href="/pricing" className="hover:text-[#cfcfcf] transition">
          Pricing
        </Link>

        <Link href="/docs" className="hover:text-[#cfcfcf] transition">
          Docs
        </Link>

        <Link href="/faq" className="hover:text-[#cfcfcf] transition">
          FAQ
        </Link>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6 text-[14px]">

        <Link
          href="/login"
          className="text-[#8a8a8a] hover:text-[#cfcfcf] transition"
        >
          Login
        </Link>

        <Link
          href="/signup"
          className="bg-[#141416] border border-[#141416] text-[#7a7a7a] px-5 py-2 rounded-md hover:bg-[#1a1a1c] transition"
        >
          Get Started
        </Link>

      </div>

    </nav>
  )
}