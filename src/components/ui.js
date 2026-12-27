'use client';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Star, Inbox } from 'lucide-react';
import { api } from '@/lib/api';

export const Skeleton = ({ className = 'h-40' }) => <div className={`animate-pulse rounded-xl bg-ink/10 ${className}`} />;
const tone = { paid: 'green', confirmed: 'green', approved: 'green', delivered: 'green', active: 'green', shipped: 'blue', pending: 'amber', unpaid: 'amber', rejected: 'red', failed: 'red', cancelled: 'red', refunded: 'red', removed: 'red', sold: 'blue' };
const colors = { green: 'bg-green-100 text-green-800', blue: 'bg-sky-100 text-sky-800', amber: 'bg-amber-100 text-amber-800', red: 'bg-red-100 text-red-800', gray: 'bg-ink/10 text-ink' };
export const Badge = ({ children, t }) => <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${colors[t || tone[children] || 'gray']}`}>{children}</span>;
export const Empty = ({ text = 'Nothing here yet.' }) => <div className="flex flex-col items-center gap-2 py-14 text-ink/60"><Inbox size={36} /><p>{text}</p></div>;
export const Stars = ({ value = 0 }) => <span className="inline-flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className={i <= Math.round(value) ? 'fill-accent text-accent' : 'text-ink/20'} />)}</span>;
export function useFetch(fn, deps = []) {
  const [data, setData] = useState(null), [error, setError] = useState(''), [loading, setLoading] = useState(true);
  const load = useCallback(async () => { setLoading(true); setError(''); try { setData(await fn()); } catch (e) { setError(e.message); } finally { setLoading(false); } }, deps); // eslint-disable-line
  useEffect(() => { load(); }, [load]);
  return { data, error, loading, reload: load };
}
export const ErrorBox = ({ msg }) => <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{msg} · <Link className="underline" href="/">Go home</Link></div>;
export function Confirm({ open, text, onYes, onNo }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/50 p-4"><div className="card w-full max-w-sm p-6"><p className="mb-5 font-medium">{text}</p><div className="flex justify-end gap-2"><button className="btn-outline" onClick={onNo}>Cancel</button><button className="btn-danger" onClick={onYes}>Confirm</button></div></div></div>;
}
