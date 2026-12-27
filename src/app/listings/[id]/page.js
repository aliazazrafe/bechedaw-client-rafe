'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Heart, MapPin, Eye } from 'lucide-react';
import { api, publicApi } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { useFetch, Skeleton, Badge, Stars, ErrorBox } from '@/components/ui';
import { taka, date } from '@/lib/utils';
export default function Details({ params }) {
  const { data: l, loading, error } = useFetch(() => publicApi(`/listings/${params.id}`), [params.id]);
  const { data: s } = authClient.useSession(); const router = useRouter(); const [img, setImg] = useState(0);
  if (loading) return <div className="container-x py-10"><Skeleton className="h-[28rem]" /></div>;
  if (error) return <div className="container-x py-10"><ErrorBox msg={error} /></div>;
  const buy = () => (s?.user ? router.push(`/checkout/${l._id}`) : router.push('/login'));
  const wish = async () => { if (!s?.user) return router.push('/login'); try { const r = await api(`/wishlist/${l._id}`, { method: 'POST' }); toast.success(r.wishlisted ? 'Saved to wishlist' : 'Removed from wishlist'); } catch (e) { toast.error(e.message); } };
  const own = s?.user?.id === l.sellerId;
  return (
    <div className="container-x grid gap-10 py-10 lg:grid-cols-2">
      <div><div className="card aspect-[4/3] overflow-hidden">{l.images?.[img] && <img src={l.images[img]} alt={l.title} className="h-full w-full object-cover" />}</div>
        <div className="mt-3 flex gap-2">{l.images?.map((u, i) => <button key={u} onClick={() => setImg(i)} className={`h-16 w-20 overflow-hidden rounded-lg border-2 ${i === img ? 'border-brand-600' : 'border-transparent'}`}><img src={u} alt="" className="h-full w-full object-cover" /></button>)}</div></div>
      <div>
        <div className="flex items-center gap-2"><Badge t="gray">{l.condition}</Badge><Badge>{l.status}</Badge></div>
        <h1 className="mt-3 text-3xl font-bold">{l.title}</h1>
        <p className="mt-2 text-3xl font-bold text-brand-700">{taka(l.price)}</p>
        <p className="mt-3 flex gap-4 text-sm text-ink/60"><span className="flex items-center gap-1"><MapPin size={14} />{l.location}</span><span className="flex items-center gap-1"><Eye size={14} />{l.views} views</span><span>Listed {date(l.createdAt)}</span></p>
        <p className="mt-5 whitespace-pre-wrap text-ink/80">{l.description}</p>
        <div className="mt-6 flex gap-3"><button disabled={l.status === 'sold' || own} onClick={buy} className="btn-primary flex-1">{l.status === 'sold' ? 'Sold' : own ? 'Your listing' : 'Buy Now'}</button><button onClick={wish} className="btn-outline" aria-label="wishlist"><Heart size={18} /></button></div>
        <div className="card mt-8 p-5"><h3 className="font-semibold">Seller</h3><div className="mt-3 flex items-center gap-3"><img src={l.seller?.profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${l.seller?.name}`} className="h-12 w-12 rounded-full" alt="" /><div><p className="font-medium">{l.seller?.businessName || l.seller?.name}</p><p className="flex items-center gap-2 text-sm"><Stars value={l.rating.avg} /> {l.rating.avg?.toFixed(1) || '0.0'} ({l.rating.count})</p></div></div></div>
        {l.reviews?.length > 0 && <div className="mt-6 space-y-3"><h3 className="font-semibold">Recent seller reviews</h3>{l.reviews.map((r) => <div key={r._id} className="rounded-lg bg-white p-3 text-sm"><Stars value={r.rating} /><p>{r.comment}</p><p className="text-xs text-ink/50">{r.reviewerName}</p></div>)}</div>}
      </div></div>);
}
