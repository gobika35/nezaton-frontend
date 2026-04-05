import Link from "next/link"

export default function ContactPage() {
  return (
    <main className="container-main space-y-24">

      {/* HERO */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Contact Nezaton
        </h1>

        <p className="text-[#8a8a8a]">
          Whether you're exploring AI automation for your business,
          need assistance with an existing product, or have a
          partnership idea, our team is here to help. Reach out and
          we’ll make sure your request reaches the right person.
        </p>

      </section>


      {/* CONTACT OPTIONS */}
      <section className="grid md:grid-cols-3 gap-10">

        {/* SALES */}
        <div className="bg-[#141416] rounded-2xl p-10 space-y-4">

          <h2 className="text-lg text-[#d0d0d0] font-semibold">
            Sales Inquiries
          </h2>

          <p className="text-[#7a7a7a] text-sm">
            Interested in Nezaton products for your business?
            Our team can help you understand how our AI
            automation tools fit your workflow.
          </p>

          <p className="text-[#9a9a9a] text-sm">
            sales@nezaton.com
          </p>

        </div>


        {/* SUPPORT */}
        <div className="bg-[#141416] rounded-2xl p-10 space-y-4">

          <h2 className="text-lg text-[#d0d0d0] font-semibold">
            Product Support
          </h2>

          <p className="text-[#7a7a7a] text-sm">
            Need help with setup, integration or troubleshooting?
            Our support team is available to guide you through
            every step.
          </p>

          <p className="text-[#9a9a9a] text-sm">
            support@nezaton.com
          </p>

        </div>


        {/* PARTNERSHIPS */}
        <div className="bg-[#141416] rounded-2xl p-10 space-y-4">

          <h2 className="text-lg text-[#d0d0d0] font-semibold">
            Partnerships
          </h2>

          <p className="text-[#7a7a7a] text-sm">
            Interested in collaborating with Nezaton or building
            integrations with our platform? We'd love to explore
            opportunities together.
          </p>

          <p className="text-[#9a9a9a] text-sm">
            partners@nezaton.com
          </p>

        </div>

      </section>


      {/* CONTACT FORM */}
      <section className="bg-[#141416] rounded-2xl p-16">

        <h2 className="text-2xl text-[#cfcfcf] mb-8">
          Send Us a Message
        </h2>

        <form className="grid md:grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-[#101012] text-[#cfcfcf] px-5 py-3 rounded-lg outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-[#101012] text-[#cfcfcf] px-5 py-3 rounded-lg outline-none"
          />

          <input
            type="text"
            placeholder="Company (optional)"
            className="bg-[#101012] text-[#cfcfcf] px-5 py-3 rounded-lg outline-none"
          />

          <input
            type="text"
            placeholder="Subject"
            className="bg-[#101012] text-[#cfcfcf] px-5 py-3 rounded-lg outline-none"
          />

          <textarea
            placeholder="How can we help you?"
            className="bg-[#101012] text-[#cfcfcf] px-5 py-4 rounded-lg outline-none md:col-span-2"
            rows={5}
          />

          <button
            className="bg-[#18181b] px-8 py-3 rounded-full text-[#cfcfcf] md:col-span-2"
          >
            Send Message
          </button>

        </form>

      </section>


      {/* RESPONSE TIME */}
      <section className="text-center max-w-xl mx-auto">

        <p className="text-[#7a7a7a]">
          Our team typically responds to inquiries within one
          business day. For urgent support related to active
          products, please include your account email in the
          message.
        </p>

      </section>

    </main>
  )
}