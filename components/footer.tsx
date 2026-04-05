import Link from "next/link"

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-[#1f1f21] bg-[#0e0e10]">

      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h3 className="text-[#cfcfcf] font-semibold mb-4">
            Nezaton
          </h3>

          <p className="text-[#7a7a7a] text-sm">
            AI automation for websites, social media and messaging platforms.
          </p>
        </div>

        {/* PRODUCTS */}
        <div>
          <h4 className="text-[#bdbdbd] mb-4 text-sm">Products</h4>

          <div className="flex flex-col gap-2 text-[#7a7a7a] text-sm">
            <Link href="/products/website-ai">Website AI</Link>
            <Link href="/products/instagram-ai">Instagram AI</Link>
            <Link href="/products/whatsapp-ai">WhatsApp AI</Link>
            <Link href="/products/email-ai">Email AI</Link>
          </div>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="text-[#bdbdbd] mb-4 text-sm">Company</h4>

          <div className="flex flex-col gap-2 text-[#7a7a7a] text-sm">
            <Link href="/pricing">Pricing</Link>
            <Link href="/docs">Docs</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        {/* LEGAL */}
        <div>
          <h4 className="text-[#bdbdbd] mb-4 text-sm">Legal</h4>

          <div className="flex flex-col gap-2 text-[#7a7a7a] text-sm">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/refund">Refund Policy</Link>
            <Link href="/cookies">Cookie Policy</Link>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-[#1f1f21] text-center py-6 text-[#6a6a6a] text-sm">
        © {new Date().getFullYear()} Nezaton. All rights reserved.
      </div>

    </footer>
  )
}