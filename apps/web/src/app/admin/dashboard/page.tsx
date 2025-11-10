export default function AdminDashboard(){
  return (
    <div className="mx-auto max-w-6xl p-8 space-y-8">
      <h1 className="text-3xl font-semibold text-navy">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-2xl border p-4"><h2 className="font-semibold">Contractor Applications</h2><p>Approve / Decline</p></div>
        <div className="rounded-2xl border p-4"><h2 className="font-semibold">Escrow Oversight</h2><p>Milestones, releases, disputes</p></div>
        <div className="rounded-2xl border p-4"><h2 className="font-semibold">Content CMS</h2><p>Homepage & Blog</p></div>
      </div>
    </div>
  );
}
