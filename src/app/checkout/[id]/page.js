'use client';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import { api, publicApi } from '@/lib/api';
import { useFetch, Skeleton } from '@/components/ui';
import { taka } from '@/lib/utils';
export default function Checkout({ params }) {
  const { data: l, loading } = useFetch(() => publicApi(`/listings/${params.id}`));
  const [addr, setAddr] = useState(''), [busy, setBusy] = useState(false);
  async function pay(e) {
    e.preventDefault(); setBusy(true);
    try { const r = await api('/orders/checkout', { method: 'POST', body: { listingId: params.id, shippingAddress: addr } }); window.location.href = r.url; }
    catch (err) { toast.error(err.message); setBusy(false); }
  }
  if (loading) return <div className="container-x py-10"><Skeleton className="h-80" /></div>;
  return <div className="container-x max-w-2xl py-10"><h1 className="text-3xl font-bold">Checkout</h1>
    <div className="card mt-6 flex gap-4 p-4"><img src={l.images?.[0]} className="h-20 w-24 rounded object-cover" alt="" /><div><p className="font-semibold">{l.title}</p><p className="text-brand-700 font-bold">{taka(l.price)}</p></div></div>
    <form onSubmit={pay} className="card mt-6 space-y-4 p-6"><div><label className="label">Shipping address</label><textarea required minLength={5} className="input" rows={3} value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="House, road, area, city, phone" /></div>
      <p className="text-xs text-ink/60">The final amount is calculated on our server. You&apos;ll be redirected to Stripe to pay securely.</p>
      <button disabled={busy} className="btn-primary w-full">{busy ? <><Loader2 className="animate-spin" size={16} />Processing…</> : `Pay ${taka(l.price)}`}</button></form></div>;
}
