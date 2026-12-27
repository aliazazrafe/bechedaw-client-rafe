'use client';
import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { publicApi } from '@/lib/api';
import { useFetch, Skeleton, Empty, ErrorBox } from '@/components/ui';
import ListingCard from '@/components/ListingCard';
function Inner({ fixedCategory }) {
  const sp = useSearchParams(); const router = useRouter();
  const qs = new URLSearchParams(sp.toString()); if (fixedCategory) qs.set('category', fixedCategory);
  const cats = useFetch(() => publicApi('/categories'));
  const { data, loading, error } = useFetch(() => publicApi(`/listings?${qs}&limit=9`), [qs.toString()]);
  const [f, setF] = useState(Object.fromEntries(sp.entries()));
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const apply = (e) => { e?.preventDefault(); const n = new URLSearchParams(Object.entries(f).filter(([, v]) => v)); n.delete('page'); router.push(`?${n}`); };
  const go = (p) => { const n = new URLSearchParams(sp.toString()); n.set('page', p); router.push(`?${n}`); };
  return (
    <div className="container-x py-10"><h1 className="text-3xl font-bold">{fixedCategory ? 'Category Listings' : 'Browse Listings'}</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr]">
        <form onSubmit={apply} className="card h-fit space-y-3 p-4">
          <input className="input" placeholder="Search title or description" value={f.q || ''} onChange={set('q')} />
          {!fixedCategory && <select className="input" value={f.category || ''} onChange={set('category')}><option value="">All categories</option>{cats.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>}
          <div className="flex gap-2"><input type="number" min="0" className="input" placeholder="Min ৳" value={f.minPrice || ''} onChange={set('minPrice')} /><input type="number" min="0" className="input" placeholder="Max ৳" value={f.maxPrice || ''} onChange={set('maxPrice')} /></div>
          <select className="input" value={f.condition || ''} onChange={set('condition')}><option value="">Any condition</option>{['new', 'like-new', 'used', 'refurbished'].map((c) => <option key={c}>{c}</option>)}</select>
          <input className="input" placeholder="Location" value={f.location || ''} onChange={set('location')} />
          <select className="input" value={f.sort || 'newest'} onChange={set('sort')}><option value="newest">Newest</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="popular">Most Popular</option></select>
          <button className="btn-primary w-full">Apply Filters</button><button type="button" className="btn-outline w-full" onClick={() => { setF({}); router.push('?'); }}>Reset</button>
        </form>
        <div>
          {error && <ErrorBox msg={error} />}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{loading ? [...Array(6)].map((_, i) => <Skeleton key={i} className="h-96" />) : data?.items.map((l) => <ListingCard key={l._id} l={l} />)}</div>
          {!loading && !error && !data?.items.length && <Empty text="No listings match your filters." />}
          {data?.pages > 1 && <div className="mt-8 flex justify-center gap-2">{[...Array(data.pages)].map((_, i) => <button key={i} onClick={() => go(i + 1)} className={`h-10 w-10 rounded-lg border ${data.page === i + 1 ? 'bg-brand-600 text-white' : 'bg-white'}`}>{i + 1}</button>)}</div>}
        </div>
      </div></div>);
}
export default function Page(props) { return <Suspense fallback={<div className="container-x py-10"><Skeleton className="h-96" /></div>}><Inner {...props} /></Suspense>; }
