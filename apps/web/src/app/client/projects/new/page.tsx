export default function NewProjectPage(){
  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold text-navy">Submit a Project</h1>
      <form className="mt-6 grid gap-4">
        <label className="grid gap-1">Trade <select className="rounded-2xl border p-3"><option>Roofing</option><option>Plumbing</option><option>Electrical</option></select></label>
        <label className="grid gap-1">Description <textarea className="rounded-2xl border p-3" rows={5} placeholder="Describe the work..."></textarea></label>
        <label className="grid gap-1">Budget (CAD) <input className="rounded-2xl border p-3" type="number" placeholder="3000"/></label>
        <div className="flex gap-3">
          <a href="/client/projects/1/quotes" className="rounded-2xl bg-trust px-6 py-3 font-bold text-white shadow hover:shadow-lg">Submit Project</a>
        </div>
      </form>
    </div>
  );
}
