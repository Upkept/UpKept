export default function TimelinePage(){
  const milestones = [
    { id: 1, name: 'Deposit & Materials', amount: 900, status: 'FUNDED' },
    { id: 2, name: 'Tear-off & Prep', amount: 1200, status: 'IN_PROGRESS' },
    { id: 3, name: 'Install & Cleanup', amount: 900, status: 'PLANNED' },
  ];
  return (
    <div className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-semibold text-navy">Project Timeline</h1>
      <div className="mt-6 space-y-3">
        {milestones.map(m => (
          <div key={m.id} className="rounded-2xl border p-4 flex items-center justify-between">
            <div><div className="font-semibold">{m.name}</div><div className="text-sm">${"{"+f"{m['amount']}"+"}"} CAD • {m.status}</div></div>
            <div className="flex gap-2">
              <button className="rounded-2xl border px-4 py-2">Message</button>
              <button className="rounded-2xl bg-trust px-4 py-2 text-white font-bold">Approve & Release</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
