export default function ContractorDashboard(){
  return (
    <div className="mx-auto max-w-6xl p-8 space-y-8">
      <h1 className="text-3xl font-semibold text-navy">Contractor Dashboard</h1>
      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border p-4">
          <h2 className="text-xl font-semibold">Available Projects</h2>
          <p className="text-sm text-gray-600">Filter by province, city, trade.</p>
          <button className="mt-3 rounded-2xl border px-4 py-2">View Project Details</button>
        </div>
        <div className="rounded-2xl border p-4">
          <h2 className="text-xl font-semibold">Quote Requests</h2>
          <div className="mt-3 flex gap-2">
            <button className="rounded-2xl border px-4 py-2">Submit Quote</button>
            <button className="rounded-2xl border px-4 py-2">Schedule Site Visit</button>
          </div>
        </div>
        <div className="rounded-2xl border p-4">
          <h2 className="text-xl font-semibold">Active Quotes</h2>
          <p className="text-sm text-gray-600">Track PENDING / APPROVED / DECLINED</p>
        </div>
        <div className="rounded-2xl border p-4">
          <h2 className="text-xl font-semibold">Active Projects</h2>
          <a href="/contractor/projects/1" className="mt-3 inline-block rounded-2xl bg-trust px-4 py-2 text-white font-bold">View Project Timeline</a>
        </div>
      </section>
    </div>
  );
}
