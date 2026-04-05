export default function CookiePolicyPage() {
  return (
    <main className="container-main space-y-16">

      {/* TITLE */}
      <section className="max-w-3xl">

        <h1 className="text-4xl text-[#cfcfcf] font-semibold mb-6">
          Cookie Policy
        </h1>

        <p className="text-[#8a8a8a]">
          This Cookie Policy explains how Nezaton uses cookies and similar
          technologies to recognize visitors and improve the experience
          on our website and services.
        </p>

      </section>


      {/* WHAT ARE COOKIES */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          What Are Cookies
        </h2>

        <p className="text-[#7a7a7a]">
          Cookies are small data files stored on your device when you
          visit a website. They help websites remember information
          about your visit, such as preferences and login sessions,
          making the experience smoother and more efficient.
        </p>

      </section>


      {/* HOW WE USE COOKIES */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          How We Use Cookies
        </h2>

        <p className="text-[#7a7a7a]">
          Nezaton uses cookies to support essential website functions
          and to better understand how visitors interact with our
          platform.
        </p>

        <ul className="text-[#7a7a7a] list-disc pl-5 space-y-2">
          <li>Maintaining secure login sessions</li>
          <li>Remembering user preferences</li>
          <li>Improving website performance</li>
          <li>Analyzing website usage and traffic patterns</li>
        </ul>

      </section>


      {/* TYPES OF COOKIES */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Types of Cookies We Use
        </h2>

        <p className="text-[#7a7a7a]">
          Different types of cookies may be used depending on the
          functionality of the platform.
        </p>

        <ul className="text-[#7a7a7a] list-disc pl-5 space-y-2">
          <li>Essential cookies required for basic website operation</li>
          <li>Performance cookies used to analyze website usage</li>
          <li>Functional cookies that remember user settings</li>
        </ul>

      </section>


      {/* MANAGING COOKIES */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Managing Cookies
        </h2>

        <p className="text-[#7a7a7a]">
          Most web browsers allow users to control cookie preferences
          through browser settings. You may choose to block or delete
          cookies at any time. However, disabling certain cookies may
          affect the functionality of some parts of the website.
        </p>

      </section>


      {/* THIRD PARTY COOKIES */}
      <section className="max-w-3xl space-y-4">

        <h2 className="text-2xl text-[#cfcfcf] font-semibold">
          Third-Party Cookies
        </h2>

        <p className="text-[#7a7a7a]">
          Some features of the platform may rely on third-party services
          such as analytics tools or external integrations. These
          services may use cookies according to their own privacy
          policies.
        </p>

      </section>


      {/* CONTACT */}
      <section className="bg-[#141416] rounded-2xl p-10 max-w-3xl">

        <h2 className="text-xl text-[#cfcfcf] mb-4">
          Contact
        </h2>

        <p className="text-[#7a7a7a]">
          If you have questions about this Cookie Policy or how
          cookies are used on our website, please contact us.
        </p>

        <p className="text-[#9a9a9a] mt-3">
          privacy@nezaton.com
        </p>

      </section>

    </main>
  )
}