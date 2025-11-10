export const metadata = { title: 'How Escrow Works — UpKept' };
export default function EscrowExplainer() {
  return (
    <div className="mx-auto max-w-4xl p-8">
      <h1 className="text-4xl font-semibold text-navy">How Escrow Works</h1>
      <p className="mt-4">UpKept uses milestone-based escrow through a third party to protect both clients and contractors. Funds are held securely and released only when work is approved.</p>
      <ol className="list-decimal ml-6 mt-6 space-y-2">
        <li>Create milestones with clear scopes.</li>
        <li>Fund a milestone to start work.</li>
        <li>Approve and release when deliverables are met.</li>
        <li>Open a dispute if needed — our team will help mediate.</li>
      </ol>
    </div>
  );
}
