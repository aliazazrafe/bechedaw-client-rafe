'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
function Inner() {
  const { data: session } = authClient.useSession(); const role = session?.user?.role;
  const sid = useSearchParams().get('session_id'); const [st, setSt] = useState('loading'), [order, setOrder] = useState();
  useEffect(() => { if (!sid) return setSt('error'); api('/orders/verify', { method: 'POST', body: { sessionId: sid } }).then((r) => { setOrder(r.order); setSt('ok'); }).catch(() => setSt('error')); }, [sid]);
  return <div className="container-x py-24 text-center">
    {st === 'loading' && <><Loader2 className="mx-auto animate-spin text-brand-600" size={48} /><p className="mt-4">Verifying your payment…</p></>}
    {st === 'ok' && <><CheckCircle2 className="mx-auto text-green-600" size={56} /><h1 className="mt-4 text-3xl font-bold">Payment successful!</h1><p className="mt-2 text-ink/60">The seller has been notified.</p>{role && <Link className="btn-primary mt-6" href={`/dashboard/${role}/orders/${order?._id}`}>View Order</Link>}</>}
    {st === 'error' && <><XCircle className="mx-auto text-red-600" size={56} /><h1 className="mt-4 text-3xl font-bold">Payment could not be verified</h1><Link className="btn-primary mt-6" href="/listings">Back to listings</Link></>}
  </div>;
}
export default function Page() { return <Suspense><Inner /></Suspense>; }