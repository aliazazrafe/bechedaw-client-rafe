'use client';
import Link from 'next/link';
import { publicApi } from '@/lib/api';
import { useFetch, Skeleton, Empty } from '@/components/ui';
export default function Categories() {
  const { data, loading } = useFetch(() => publicApi('/categories'));
  return <div className="container-x py-10"><h1 className="text-3xl font-bold">Categories</h1>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{loading ? [...Array(8)].map((_, i) => <Skeleton key={i} className="h-40" />) : data?.map((c) => <Link key={c._id} href={`/categories/${c._id}`} className="card flex h-40 flex-col justify-between p-5 transition hover:-translate-y-1 hover:border-brand-600"><div><h3 className="text-lg font-semibold">{c.name}</h3><p className="line-clamp-2 text-sm text-ink/60">{c.description}</p></div><span className="text-sm font-semibold text-brand-600">{c.listingCount} listings →</span></Link>)}</div>
    {!loading && !data?.length && <Empty text="No categories yet." />}</div>;
}
