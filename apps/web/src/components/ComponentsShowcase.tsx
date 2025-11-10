export function ComponentsShowcase(){
  const features = [
    { title: 'Escrow / Secure Payments', text: 'Milestone-based transparency and protection.' },
    { title: 'Trades Directory', text: 'Searchable by city, province, and specialization.' },
    { title: 'AI Chat Support (Kee)', text: 'Real-time help and guidance.' },
    { title: 'Smart Matching Engine', text: 'Auto-connects projects to best-fit contractors.' },
  ];
  return (
    <section>
      <h2 className="text-3xl font-semibold text-navy">Components of UpKept</h2>
      <div className="mt-4 grid md:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <div key={i} className="rounded-2xl border p-4 hover:shadow">
            <div className="font-semibold">{f.title}</div>
            <div className="text-sm mt-1">{f.text}</div>
          </div>
        ))}
      </div>
      <a href="/features" className="mt-4 inline-block rounded-2xl border px-6 py-3 font-bold">Discover All Features</a>
    </section>
  );
}
