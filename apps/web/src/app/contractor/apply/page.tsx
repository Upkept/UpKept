export default function ContractorApplyPage(){
  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold text-navy">Join UpKept’s Network</h1>
      <p className="mt-2 text-gray-700">Grow your business through verified clients and secure escrow payments.</p>
      <form className="mt-6 grid gap-4">
        <label className="grid gap-1">Company Name <input className="rounded-2xl border p-3" /></label>
        <label className="grid gap-1">Trades Offered <input className="rounded-2xl border p-3" placeholder="Roofing, Plumbing"/></label>
        <div className="grid grid-cols-2 gap-4">
          <label className="grid gap-1">Province <input className="rounded-2xl border p-3" placeholder="AB"/></label>
          <label className="grid gap-1">City <input className="rounded-2xl border p-3" placeholder="Calgary"/></label>
        </div>
        <label className="grid gap-1">Residential / Commercial <select className="rounded-2xl border p-3"><option>Residential</option><option>Commercial</option><option>Both</option></select></label>
        <label className="grid gap-1">Years in Business <input type="number" className="rounded-2xl border p-3"/></label>
        <label className="grid gap-1">Company Summary <textarea className="rounded-2xl border p-3" rows={4}></textarea></label>
        <button className="rounded-2xl bg-trust px-6 py-3 font-bold text-white shadow hover:shadow-lg">Submit Application</button>
      </form>
      <p className="mt-4 text-sm text-gray-600">Your application has been received! Our verification team will review your details and contact you once approved.</p>
    </div>
  );
}
