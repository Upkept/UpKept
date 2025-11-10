export default function QuotesPage(){
  // Static dummy data for MVP scaffold
  const quotes = [
    { id: 1, contractor: 'Trust Roofing Co.', amount: 2800, status: 'PENDING' },
    { id: 2, contractor: 'Kelowna Roof Pros', amount: 3100, status: 'PENDING' },
    { id: 3, contractor: 'Green Peak Roofing', amount: 2950, status: 'PENDING' },
  ];
  return (
    <div className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-semibold text-navy">Project Quotes</h1>
      <div className="mt-6 grid gap-4">
        {quotes.map(q => (
          <div key={q.id} className="rounded-2xl border p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">{q.contractor}</div>
              <div>${"{"+f"{q['amount']}"+"}"} CAD • <span className="text-sm text-gray-600">{q.status}</span></div>
            </div>
            <a href="/client/projects/1/timeline" className="rounded-2xl bg-trust px-4 py-2 text-white font-bold">Accept Quote</a>
          </div>
        ))}
      </div>
    </div>
  );
}
