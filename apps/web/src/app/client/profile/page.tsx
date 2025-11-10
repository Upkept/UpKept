export default function ClientProfilePage() {
  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold text-navy">Client Profile</h1>
      <form className="mt-6 grid grid-cols-1 gap-4">
        <label className="grid gap-1">Full Name <input className="rounded-2xl border p-3" placeholder="Jane Doe"/></label>
        <label className="grid gap-1">Province <input className="rounded-2xl border p-3" placeholder="BC"/></label>
        <label className="grid gap-1">City <input className="rounded-2xl border p-3" placeholder="Kelowna"/></label>
        <label className="grid gap-1">Role <select className="rounded-2xl border p-3"><option>Homeowner</option><option>Property Manager</option></select></label>
        <div className="flex gap-3 mt-2">
          <a href="/client/projects/new" className="rounded-2xl bg-trust px-6 py-3 font-bold text-white shadow hover:shadow-lg">Start Your Project</a>
        </div>
      </form>
    </div>
  );
}
