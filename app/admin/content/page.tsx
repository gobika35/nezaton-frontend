export default function AdminContentPage() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-[#cfcfcf] mb-2">
          Content Management
        </h1>

        <p className="text-sm text-[#7a7a7a]">
          Manage website content and platform resources.
        </p>
      </div>


      {/* CONTENT SECTIONS */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-[#141416] p-6 rounded-xl">
          <h2 className="text-[#cfcfcf] font-medium mb-3">
            FAQ Page
          </h2>

          <p className="text-sm text-[#7a7a7a] mb-4">
            Update frequently asked questions shown on the website.
          </p>

          <button className="bg-[#18181b] px-4 py-2 rounded-lg text-sm text-[#cfcfcf]">
            Edit FAQ
          </button>
        </div>


        <div className="bg-[#141416] p-6 rounded-xl">
          <h2 className="text-[#cfcfcf] font-medium mb-3">
            Documentation
          </h2>

          <p className="text-sm text-[#7a7a7a] mb-4">
            Manage platform documentation and guides.
          </p>

          <button className="bg-[#18181b] px-4 py-2 rounded-lg text-sm text-[#cfcfcf]">
            Edit Docs
          </button>
        </div>


        <div className="bg-[#141416] p-6 rounded-xl">
          <h2 className="text-[#cfcfcf] font-medium mb-3">
            Legal Pages
          </h2>

          <p className="text-sm text-[#7a7a7a] mb-4">
            Update privacy policy, terms of service, and other legal content.
          </p>

          <button className="bg-[#18181b] px-4 py-2 rounded-lg text-sm text-[#cfcfcf]">
            Manage Legal Content
          </button>
        </div>


        <div className="bg-[#141416] p-6 rounded-xl">
          <h2 className="text-[#cfcfcf] font-medium mb-3">
            Announcements
          </h2>

          <p className="text-sm text-[#7a7a7a] mb-4">
            Publish platform announcements or updates.
          </p>

          <button className="bg-[#18181b] px-4 py-2 rounded-lg text-sm text-[#cfcfcf]">
            Create Announcement
          </button>
        </div>

      </div>

    </div>
  )
}