export default function RefundPolicyPage() {
  return (
    <main className="container-main space-y-16">

      {/* TITLE */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Refund Policy
        </h1>

        <p className="text-[#8a8a8a]">
          This Refund Policy explains how payments and cancellations are
          handled for Nezaton products and services. By purchasing or
          subscribing to our services, you agree to the terms outlined
          in this policy.
        </p>

      </section>


      {/* GENERAL POLICY */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          General Policy
        </h2>

        <p className="text-[#7a7a7a]">
          All purchases made through Nezaton are considered final and
          non-refundable. Due to the nature of digital products and
          AI automation services, we do not offer refunds once a
          purchase has been completed.
        </p>

        <p className="text-[#7a7a7a]">
          However, if you experience issues with the platform or need
          assistance using any feature, our team will work with you
          to resolve the problem as quickly as possible.
        </p>

      </section>


      {/* SUBSCRIPTIONS */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Subscription Cancellation
        </h2>

        <p className="text-[#7a7a7a]">
          For services purchased through a monthly subscription,
          users may cancel their subscription at any time.
        </p>

        <p className="text-[#7a7a7a]">
          Once a subscription is canceled, the service will remain
          active until the end of the current billing cycle and will
          not renew for the following period.
        </p>

      </section>


      {/* SUPPORT FIRST */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Resolving Issues
        </h2>

        <p className="text-[#7a7a7a]">
          If you encounter technical difficulties or unexpected
          behavior while using Nezaton services, we encourage you
          to contact our support team before canceling your plan.
        </p>

        <p className="text-[#7a7a7a]">
          Many issues can be resolved quickly with assistance
          from our team, ensuring you get the full value from
          the platform.
        </p>

      </section>


      {/* EXCEPTIONS */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Exceptional Circumstances
        </h2>

        <p className="text-[#7a7a7a]">
          In rare situations involving billing errors or duplicate
          charges, Nezaton may review the case and issue corrections
          when appropriate.
        </p>

      </section>


      {/* CONTACT */}
      <section className="bg-[#141416] rounded-2xl p-10 max-w-3xl">

        <h2 className="text-xl text-[#cfcfcf] mb-4">
          Contact
        </h2>

        <p className="text-[#7a7a7a]">
          If you have questions regarding billing, subscriptions
          or this Refund Policy, please contact our support team.
        </p>

        <p className="text-[#9a9a9a] mt-3">
          support@nezaton.com
        </p>

      </section>

    </main>
  )
}