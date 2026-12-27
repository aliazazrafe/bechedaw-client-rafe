import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { Badge } from './ui';
import { taka } from '@/lib/utils';
export default function ListingCard({ l }) {
  return (
    <div className="card flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] bg-ink/5">
        {l.images?.[0] && <img src={l.images[0]} alt={l.title} className="h-full w-full object-cover" />}
        <span className="absolute left-3 top-3"><Badge t="gray">{l.condition}</Badge></span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{l.categoryName || 'Listing'}</p>
        <h3 className="mt-1 line-clamp-1 text-lg font-semibold">{l.title}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-ink/70">{l.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-brand-700">{taka(l.price)}</span>
          <span className="flex items-center gap-1 text-xs text-ink/60"><MapPin size={13} />{l.location}</span>
        </div>
        <Link href={`/listings/${l._id}`} className="btn-primary mt-4">View Details</Link>
      </div>
    </div>
  );
}
