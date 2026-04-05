export default function PrivacyPolicyPage() {
  return (
    <main className="container-main space-y-16">

      {/* TITLE */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Privacy Policy
        </h1>

        <p className="text-[#8a8a8a]">
          Nezaton respects your privacy and is committed to protecting your
          personal information. This Privacy Policy explains how we collect,
          use and safeguard information when you use our website and services.
        </p>

      </section>


      {/* INFORMATION WE COLLECT */}
      <section className="space-y-4 max-w-3xl">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Information We Collect
        </h2>

        <p className="text-[#7a7a7a]">
          When you interact with Nezaton services, we may collect certain
          information to provide and improve our platform.
        </p>

        <ul className="text-[#7a7a7a] space-y-2 list-disc pl-5">
          <li>Account information such as name and email address</li>
          <li>Business information you provide for AI training</li>
          <li>Usage data related to platform features and activity</li>
          <li>Technical data such as device, browser and connection details</li>
        </ul>

      </section>


      {/* HOW WE USE DATA */}
      <section className="space-y-4 max-w-3xl">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          How We Use Information
        </h2>

        <p className="text-[#7a7a7a]">
          Information collected through our platform is used to operate,
          maintain and improve our services. This includes providing AI
          automation, improving system performance and supporting customer
          requests.
        </p>

        <ul className="text-[#7a7a7a] space-y-2 list-disc pl-5">
          <li>Providing access to Nezaton products</li>
          <li>Improving AI automation capabilities</li>
          <li>Responding to support requests</li>
          <li>Ensuring platform security and reliability</li>
        </ul>

      </section>


      {/* DATA SECURITY */}
      <section className="space-y-4 max-w-3xl">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Data Security
        </h2>

        <p className="text-[#7a7a7a]">
          Nezaton implements technical and organizational measures to protect
          user data from unauthorized access, loss or misuse. We continuously
          monitor our systems to maintain secure and reliable operations.
        </p>

      </section>


      {/* THIRD PARTY SERVICES */}
      <section className="space-y-4 max-w-3xl">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Third-Party Services
        </h2>

        <p className="text-[#7a7a7a]">
          Some Nezaton features integrate with external platforms such as
          websites, social media services, messaging applications and email
          providers. When using these integrations, information may be
          processed according to the policies of those services.
        </p>

      </section>


      {/* USER RIGHTS */}
      <section className="space-y-4 max-w-3xl">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Your Rights
        </h2>

        <p className="text-[#7a7a7a]">
          Users may request access, correction or deletion of personal
          information stored by Nezaton. If you would like to manage or
          remove your data, please contact our support team.
        </p>

      </section>


      {/* POLICY UPDATES */}
      <section className="space-y-4 max-w-3xl">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Policy Updates
        </h2>

        <p className="text-[#7a7a7a]">
          We may update this Privacy Policy from time to time to reflect
          improvements to our services or changes in regulatory
          requirements. Updated versions will always be published on
          this page.
        </p>

      </section>


      {/* CONTACT */}
      <section className="bg-[#141416] rounded-2xl p-10 max-w-3xl">

        <h2 className="text-xl text-[#cfcfcf] mb-4">
          Contact
        </h2>

        <p className="text-[#7a7a7a]">
          If you have questions regarding this Privacy Policy or how your
          information is handled, please contact us at:
        </p>

        <p className="text-[#9a9a9a] mt-3">
          privacy@nezaton.com
        </p>

      </section>

    </main>
  )
}