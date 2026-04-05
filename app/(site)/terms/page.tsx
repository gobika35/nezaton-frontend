export default function TermsPage() {
  return (
    <main className="container-main space-y-16">

      {/* TITLE */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Terms of Service
        </h1>

        <p className="text-[#8a8a8a]">
          These Terms of Service govern your access to and use of Nezaton
          products and services. By accessing or using our platform you
          agree to comply with these terms.
        </p>

      </section>


      {/* ACCEPTANCE */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Acceptance of Terms
        </h2>

        <p className="text-[#7a7a7a]">
          By using the Nezaton platform, you confirm that you have read,
          understood and agreed to these Terms of Service. If you do not
          agree with these terms, you should not use our services.
        </p>

      </section>


      {/* SERVICES */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Description of Services
        </h2>

        <p className="text-[#7a7a7a]">
          Nezaton provides AI-powered automation tools designed to assist
          businesses in managing conversations across websites, social
          media platforms, messaging applications and email systems.
        </p>

        <p className="text-[#7a7a7a]">
          Our services may evolve over time as new features, integrations
          and improvements are introduced to the platform.
        </p>

      </section>


      {/* ACCOUNT */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          User Accounts
        </h2>

        <p className="text-[#7a7a7a]">
          To access certain features of the platform, users may be required
          to create an account. You are responsible for maintaining the
          security of your account credentials and all activities that
          occur under your account.
        </p>

        <p className="text-[#7a7a7a]">
          You agree to provide accurate and complete information during
          account registration and to update your information when
          necessary.
        </p>

      </section>


      {/* ACCEPTABLE USE */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Acceptable Use
        </h2>

        <p className="text-[#7a7a7a]">
          Users agree to use Nezaton services in a lawful and responsible
          manner. The platform may not be used for activities that violate
          applicable laws, regulations or the rights of others.
        </p>

        <ul className="text-[#7a7a7a] list-disc pl-5 space-y-2">
          <li>Sending spam or unsolicited communications</li>
          <li>Using the service for fraudulent or harmful purposes</li>
          <li>Attempting to disrupt or compromise platform security</li>
        </ul>

      </section>


      {/* PAYMENTS */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Payments and Subscriptions
        </h2>

        <p className="text-[#7a7a7a]">
          Some Nezaton products may require payment for access. Pricing
          details and billing terms are displayed on the pricing page.
        </p>

        <p className="text-[#7a7a7a]">
          Subscription plans may renew automatically unless canceled
          before the renewal date.
        </p>

      </section>


      {/* LIMITATION */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Limitation of Liability
        </h2>

        <p className="text-[#7a7a7a]">
          Nezaton provides its services on an "as available" basis.
          While we strive to maintain reliable operations, we do not
          guarantee uninterrupted access or error-free performance.
        </p>

        <p className="text-[#7a7a7a]">
          To the maximum extent permitted by law, Nezaton shall not be
          liable for indirect or consequential damages resulting from
          the use of the platform.
        </p>

      </section>


      {/* TERMINATION */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Termination
        </h2>

        <p className="text-[#7a7a7a]">
          Nezaton reserves the right to suspend or terminate access to
          services if a user violates these Terms of Service or engages
          in activities that threaten the security or integrity of the
          platform.
        </p>

      </section>


      {/* CHANGES */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Changes to Terms
        </h2>

        <p className="text-[#7a7a7a]">
          These Terms of Service may be updated periodically to reflect
          changes to our services or legal obligations. Updated versions
          will be published on this page.
        </p>

      </section>


      {/* CONTACT */}
      <section className="bg-[#141416] rounded-2xl p-10 max-w-3xl">

        <h2 className="text-xl text-[#cfcfcf] mb-4">
          Contact
        </h2>

        <p className="text-[#7a7a7a]">
          For questions regarding these Terms of Service, please contact:
        </p>

        <p className="text-[#9a9a9a] mt-3">
          legal@nezaton.com
        </p>

      </section>

    </main>
  )
}