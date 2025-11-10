export function TestimonialsCTA(){
  const reviews = [
    { quote: 'UpKept made hiring my roofer stress-free.', who: 'Homeowner, Kelowna' },
    { quote: 'The escrow feature gave both of us peace of mind.', who: 'Contractor, Calgary' },
    { quote: 'Finally, a platform that protects clients and contractors.', who: 'Property Manager, Edmonton' },
  ];
  return (
    <section>
      <h2 className="text-3xl font-semibold text-navy">What People Say</h2>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        {reviews.map((r, i) => (
          <figure key={i} className="rounded-2xl border p-4">
            <blockquote className="italic">“{r.quote}”</blockquote>
            <figcaption className="mt-2 text-sm text-gray-600">— {r.who}</figcaption>
          </figure>
        ))}
      </div>
      <a href="/client/profile" className="mt-4 inline-block rounded-2xl bg-trust px-6 py-3 font-bold text-white shadow">Get Started Today</a>
    </section>
  );
}
