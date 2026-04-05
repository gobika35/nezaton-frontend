"use client"

import { usePathname } from "next/navigation"

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  if (pathname.startsWith("/dashboard")) {
    return <>{children}</>
  }

  return <>{children}</>
}