export function WhatWeDo(){
  const steps = [
    { title: 'Post your project' },
    { title: 'Get matched with vetted contractors' },
    { title: 'Approve quotes and pay securely through escrow' },
    { title: 'Track progress until completion' },
  ];
  return (
    <section>
      <h2 className="text-3xl font-semibold text-navy">What We Do</h2>
      <div className="mt-4 grid md:grid-cols-4 gap-4">
        {steps.map((s, i) => (
          <div key={i} className="rounded-2xl border p-4 hover:shadow transition-shadow">
            <div className="font-semibold">{s.title}</div>
          </div>
        ))}
      </div>
      <a href="/client/profile" className="mt-4 inline-block rounded-2xl bg-trust px-6 py-3 font-bold text-white shadow">Start Your Project</a>
    </section>
  );
}
