'use client';
import { useState } from 'react';

export function Kee(){
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-6 right-6">
      {open && (
        <div className="mb-3 w-80 rounded-2xl border bg-white p-4 shadow-lg">
          <div className="font-semibold">Hi 👋 I’m Kee</div>
          <p className="text-sm text-gray-600">How can I help today?</p>
          <div className="mt-3 grid gap-2">
            <a className="rounded-2xl border px-3 py-2 text-left" href="/client/projects/new">Find a Contractor</a>
            <a className="rounded-2xl border px-3 py-2 text-left" href="/client/projects/new">Submit a Project</a>
            <a className="rounded-2xl border px-3 py-2 text-left" href="/client/projects/1/timeline">Track My Project</a>
            <a className="rounded-2xl border px-3 py-2 text-left" href="/contractor/apply">Apply as Contractor</a>
            <button className="rounded-2xl border px-3 py-2 text-left" onClick={() => alert('Opening Zendesk (placeholder)')}>Talk to Support</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="rounded-full bg-trust px-5 py-3 text-white font-bold shadow-lg">
        {open ? 'Close Kee' : 'Chat with Kee'}
      </button>
    </div>
  );
}
