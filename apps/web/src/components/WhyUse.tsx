export function WhyUse(){
  const items = [
    { title: 'Escrow Protection', text: 'Payments are released only after milestones are complete.' },
    { title: 'Verified Contractors', text: 'Every contractor passes license, insurance, and reference checks.' },
    { title: 'Legal & Payment Security', text: 'Built-in contracts and lien protection.' },
    { title: 'All Trades, One Platform', text: 'From roofing and plumbing to commercial builds.' },
    { title: '24/7 Support', text: 'Live chat and AI assistance whenever you need it.' },
  ];
  return (
    <section>
      <h2 className="text-3xl font-semibold text-navy">Why Use UpKept</h2>
      <div className="mt-4 grid md:grid-cols-5 gap-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-2xl border p-4 hover:shadow transition-shadow">
            <div className="font-semibold">✔ {it.title}</div>
            <div className="text-sm mt-1">{it.text}</div>
          </div>
        ))}
      </div>
      <a href="/escrow" className="mt-4 inline-block rounded-2xl border px-6 py-3 font-bold">See How Escrow Works</a>
    </section>
  );
}
