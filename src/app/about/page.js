export default function About() {
  return <div className="container-x max-w-3xl py-12"><h1 className="text-4xl font-bold">About Bechedaw.com</h1>
    <p className="mt-4 text-ink/80">Bechedaw.com is a community marketplace for pre-owned goods. We replace scattered social-media groups with a verified, searchable and secure platform where neighbours can sell what they no longer need and find affordable second-hand products nearby.</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2">{[['Verified sellers', 'Admins approve every seller.'], ['Moderated listings', 'Every listing is reviewed.'], ['Secure payments', 'Server-verified online payments.'], ['Trusted reviews', 'One review per delivered order.']].map(([t, d]) => <div key={t} className="card p-5"><h3 className="font-semibold">{t}</h3><p className="text-sm text-ink/60">{d}</p></div>)}</div>
    <h2 id="terms" className="mt-12 text-2xl font-bold">Terms of Use</h2>
    <p className="mt-3 text-sm text-ink/70">By using Bechedaw.com you agree to list only items you own, describe them honestly, and not misuse the platform. Accounts engaged in fraud may be banned. Payments are processed by third-party gateways and verified server-side. Refunds are handled by platform administrators.</p></div>;
}
