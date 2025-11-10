export function Hero(){
  return (
    <section className="relative overflow-hidden rounded-2xl bg-white border">
      <div className="absolute inset-0 scale-105 bg-[url('/img/hero-handshake.svg')] bg-cover bg-center animate-slow-zoom opacity-90"></div>
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-text">
        <h1 className="text-5xl font-semibold text-navy">Connecting Real People with Real Businesses — Safely.</h1>
        <p className="mt-4 max-w-2xl text-lg">UpKept protects every project through escrow payments, verified contractors, and real-time customer service.</p>
        <div className="mt-8 flex gap-4">
          <a href="/client/profile" className="rounded-2xl bg-trust px-6 py-3 font-bold text-white shadow hover:shadow-lg">Find a Contractor</a>
          <a href="/contractor/apply" className="rounded-2xl border border-trust px-6 py-3 font-bold text-trust hover:shadow">Join as a Contractor</a>
        </div>
      </div>
    </section>
  );
}
