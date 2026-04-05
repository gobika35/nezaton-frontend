export default function FAQPage() {
  return (
    <main className="container-main space-y-24">

      {/* HERO */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Questions People Often Ask
        </h1>

        <p className="text-[#8a8a8a]">
          When businesses start using AI automation they usually have
          a few important questions. Here are clear answers to the most
          common ones about Nezaton products.
        </p>

      </section>


      {/* PRODUCT QUESTIONS */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Product & Features
        </h2>

        <div className="space-y-6">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Do I need technical skills to use Nezaton?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              No technical background is required. The platform is designed
              so businesses can connect their accounts and configure AI
              behavior with simple settings.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Can the AI understand my business information?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Yes. You can provide website content, FAQs, documents or
              product details so the AI can respond accurately to customer
              questions.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Can I customize how the AI responds?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Absolutely. You can control tone, style and the information
              the AI uses when responding to customers.
            </p>
          </div>

        </div>

      </section>


      {/* INTEGRATIONS */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Integrations
        </h2>

        <div className="space-y-6">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              How does the Website AI Chatbot work?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              After installation, the chatbot appears on your website and
              automatically interacts with visitors. It answers questions,
              provides information and helps guide users through your
              services or products.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Can Instagram AI reply to every DM automatically?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Yes. Instagram DM AI can automatically respond to incoming
              messages, helping you stay responsive even when your team
              is offline.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Does WhatsApp AI replace human support?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              The AI assists with common questions and repetitive
              conversations. Your team can still step in whenever human
              assistance is needed.
            </p>
          </div>

        </div>

      </section>


      {/* PRICING */}
      <section className="space-y-10">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Pricing & Plans
        </h2>

        <div className="space-y-6">

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Do you offer monthly and one-time plans?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Yes. Businesses can choose between a one-time purchase
              or a monthly subscription depending on their needs.
            </p>
          </div>

          <div className="bg-[#141416] p-8 rounded-2xl">
            <h3 className="text-[#d0d0d0] mb-2">
              Can I upgrade later?
            </h3>

            <p className="text-[#7a7a7a] text-sm">
              Absolutely. Plans are flexible so you can upgrade or
              switch options whenever your business grows.
            </p>
          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="bg-[#141416] rounded-2xl p-16 text-center">

        <h2 className="text-2xl text-[#cfcfcf] mb-4">
          Still Have Questions?
        </h2>

        <p className="text-[#7a7a7a] mb-8 max-w-xl mx-auto">
          If you need more information about Nezaton products or
          integrations, our support team is ready to help.
        </p>

        <a
          href="/contact"
          className="bg-[#18181b] px-8 py-3 rounded-full text-[#cfcfcf]"
        >
          Contact Support
        </a>

      </section>

    </main>
  )
}