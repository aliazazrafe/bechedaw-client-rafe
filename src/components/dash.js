'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { api } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { useFetch, Skeleton, Badge, Empty, ErrorBox, Confirm, Stars } from './ui';
import { taka, date, uploadImage } from '@/lib/utils';
const COLORS = ['#0f766e', '#e8a317', '#0ea5e9', '#ef4444', '#8b5cf6', '#64748b'];

export const Stat = ({ label, value }) => <div className="card p-5"><p className="text-sm text-ink/60">{label}</p><p className="mt-1 text-2xl font-bold text-brand-700">{value}</p></div>;
const Panel = ({ title, children }) => <div className="card p-5"><h3 className="mb-3 font-semibold">{title}</h3><div className="h-64">{children}</div></div>;
const TrendChart = ({ data = [] }) => <ResponsiveContainer><LineChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" fontSize={12} /><YAxis fontSize={12} /><Tooltip /><Line dataKey="value" stroke="#0f766e" strokeWidth={2} /></LineChart></ResponsiveContainer>;
const PieC = ({ data = [] }) => <ResponsiveContainer><PieChart><Pie data={data} dataKey="value" nameKey="name" outerRadius={85} label>{data.map((_, i) => <Cell key={i} fill={COLORS[i % 6]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>;

export function Table({ cols, rows, empty }) {
  if (!rows?.length) return <Empty text={empty} />;
  return <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead className="bg-brand-50 text-xs uppercase text-ink/60"><tr>{cols.map(([h]) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={r._id || i} className="border-t border-ink/5">{cols.map(([h, f]) => <td key={h} className="px-4 py-3 align-middle">{f(r)}</td>)}</tr>)}</tbody></table></div>;
}
// Generic data page: fetch + search + filters + row actions with confirm dialog
export function DataPage({ title, path, cols, actions, search, filters = [] }) {
  const [q, setQ] = useState(''), [fv, setFv] = useState({}), [ask, setAsk] = useState(null);
  const sep = path.includes('?') ? '&' : '?';
  const qs = new URLSearchParams({ ...(q && { q }), ...Object.fromEntries(Object.entries(fv).filter(([, v]) => v)) }).toString();
  const { data, loading, error, reload } = useFetch(() => api(`${path}${qs ? sep + qs : ''}`), [path, qs]);
  const run = async (a, r) => { try { await a.run(r); toast.success(a.ok || 'Done'); reload(); } catch (e) { toast.error(e.message); } };
  const all = [...cols, ...(actions ? [['Actions', (r) => <div className="flex flex-wrap gap-2">{actions(r).filter(Boolean).map((a) => <button key={a.label} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${a.danger ? 'bg-red-100 text-red-700' : 'bg-brand-100 text-brand-700'}`} onClick={() => (a.confirm ? setAsk({ a, r }) : run(a, r))}>{a.label}</button>)}</div>]] : [])];
  return <div><h1 className="mb-4 text-2xl font-bold">{title}</h1>
    {(search || filters.length > 0) && <div className="mb-4 flex flex-wrap gap-3">{search && <input className="input max-w-xs" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />}
      {filters.map((f) => <select key={f.key} className="input max-w-[11rem]" value={fv[f.key] || ''} onChange={(e) => setFv({ ...fv, [f.key]: e.target.value })}><option value="">{f.label}</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>)}</div>}
    {error ? <ErrorBox msg={error} /> : loading ? <Skeleton className="h-64" /> : <Table cols={all} rows={data} />}
    <Confirm open={!!ask} text={ask?.a.confirm} onNo={() => setAsk(null)} onYes={() => { const x = ask; setAsk(null); run(x.a, x.r); }} /></div>;
}
const orderId = (role) => (r) => <Link className="font-mono text-brand-600 underline" href={`/dashboard/${role}/orders/${r._id}`}>#{String(r._id).slice(-6)}</Link>;
export const orderCols = (role) => [['Order', orderId(role)], ['Listing', (r) => r.listingTitle], ['Amount', (r) => taka(r.amount)], ['Payment', (r) => <Badge>{r.paymentStatus}</Badge>], ['Status', (r) => <Badge>{r.status}</Badge>], ['Date', (r) => date(r.createdAt)]];

export function Overview({ role }) {
  const { data: d, loading, error } = useFetch(() => api(`/stats/${role}`), [role]);
  if (loading) return <Skeleton className="h-96" />; if (error) return <ErrorBox msg={error} />;
  if (role === 'user') return <div className="space-y-6"><h1 className="text-2xl font-bold">Overview</h1><div className="grid gap-4 sm:grid-cols-3"><Stat label="Total Orders" value={d.totalOrders} /><Stat label="Total Spent" value={taka(d.totalSpent)} /><Stat label="Wishlist" value={d.wishlistCount} /></div>
    <h2 className="font-semibold">Recent Orders</h2><Table cols={orderCols('user')} rows={d.recent} empty="No orders yet" />
    <h2 className="font-semibold">Recent Reviews</h2><Table cols={[['Listing', (r) => r.listingTitle], ['Rating', (r) => <Stars value={r.rating} />], ['Comment', (r) => r.comment]]} rows={d.reviews} empty="No reviews yet" /></div>;
  if (role === 'seller') return <div className="space-y-6"><h1 className="text-2xl font-bold">Seller Overview</h1><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Stat label="Total Listings" value={d.totalListings} /><Stat label="Orders Received" value={d.totalOrders} /><Stat label="Sales Revenue" value={taka(d.revenue)} /><Stat label="Pending Shipments" value={d.pendingShipments} /></div>
    <div className="grid gap-4 lg:grid-cols-3"><Panel title="Monthly revenue"><TrendChart data={d.revenueTrend} /></Panel><Panel title="Monthly orders"><TrendChart data={d.orderTrend} /></Panel><Panel title="Listing status"><PieC data={d.listingStatus} /></Panel></div>
    <h2 className="font-semibold">Recent Orders</h2><Table cols={orderCols('seller')} rows={d.recent} empty="No orders yet" /></div>;
  return <div className="space-y-6"><h1 className="text-2xl font-bold">Platform Overview</h1><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Stat label="Users" value={d.totalUsers} /><Stat label="Sellers (pending/approved)" value={`${d.pendingSellers}/${d.approvedSellers}`} /><Stat label="Orders" value={d.totalOrders} /><Stat label="Revenue" value={taka(d.totalRevenue)} /></div>
    <div className="grid gap-4 lg:grid-cols-2"><Panel title="Monthly listings"><TrendChart data={d.listingTrend} /></Panel><Panel title="Monthly orders"><TrendChart data={d.orderTrend} /></Panel><Panel title="Listing status"><PieC data={d.listingStatus} /></Panel>
      <Panel title="Popular categories"><ResponsiveContainer><BarChart data={d.topCategories}><XAxis dataKey="name" fontSize={11} /><YAxis fontSize={12} /><Tooltip /><Bar dataKey="value" fill="#0f766e" /></BarChart></ResponsiveContainer></Panel></div>
    <Panel title={`Seller applications by month (pending now: ${d.pendingApplications})`}><ResponsiveContainer><BarChart data={d.applicationTrend}><XAxis dataKey="month" fontSize={12} /><YAxis fontSize={12} /><Tooltip /><Bar dataKey="value" fill="#e8a317" /></BarChart></ResponsiveContainer></Panel></div>;
}

export function OrderDetail({ id, role }) {
  const { data: o, loading, error, reload } = useFetch(() => api(`/orders/${id}`), [id]);
  const [rating, setRating] = useState(5), [comment, setComment] = useState('');
  if (loading) return <Skeleton className="h-80" />; if (error) return <ErrorBox msg={error} />;
  const act = async (fn, ok) => { try { await fn(); toast.success(ok); reload(); } catch (e) { toast.error(e.message); } };
  const isBuyer = o.buyerId !== o.sellerId && true;
  return <div className="space-y-6"><h1 className="text-2xl font-bold">Order #{String(o._id).slice(-6)}</h1>
    <div className="card flex flex-col gap-4 p-5 sm:flex-row"><img src={o.listingImage} className="h-28 w-36 rounded-lg object-cover" alt="" /><div className="space-y-1 text-sm"><p className="text-lg font-semibold">{o.listingTitle}</p><p>Amount: <b>{taka(o.amount)}</b></p><p>Payment: <Badge>{o.paymentStatus}</Badge> Status: <Badge>{o.status}</Badge></p><p>Seller: {o.seller?.businessName || o.seller?.name} ({o.seller?.email})</p><p>Ship to: {o.shippingAddress}</p></div></div>
    <div className="card p-5"><h3 className="mb-3 font-semibold">Timeline</h3><ol className="space-y-2 border-l-2 border-brand-100 pl-4 text-sm">{o.timeline?.map((t, i) => <li key={i}><Badge>{t.status}</Badge> <span className="text-ink/60">{date(t.at)}</span></li>)}</ol></div>
    <div className="flex flex-wrap gap-3">
      {o.status === 'shipped' && <button className="btn-primary" onClick={() => act(() => api(`/orders/${o._id}/deliver`, { method: 'PATCH' }), 'Marked as delivered')}>Mark as Delivered</button>}
      {o.paymentStatus === 'paid' && <button className="btn-outline" onClick={() => window.print()}>Download Receipt</button>}</div>
    {o.status === 'delivered' && !o.reviewed && <div className="card space-y-3 p-5"><h3 className="font-semibold">Leave a Review</h3><select className="input max-w-[8rem]" value={rating} onChange={(e) => setRating(+e.target.value)}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}</select><textarea className="input" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your experience" />
      <button className="btn-primary" onClick={() => act(() => api('/reviews', { method: 'POST', body: { orderId: o._id, rating, comment } }), 'Review submitted')}>Submit review</button></div>}</div>;
}

export function ListingForm({ id }) {
  const router = useRouter(); const cats = useFetch(() => api('/categories', { auth: false }));
  const [f, setF] = useState({ title: '', description: '', price: '', categoryId: '', condition: 'used', location: '', images: [] }), [busy, setBusy] = useState(false);
  useFetch(async () => { if (id) setF(await api(`/listings/${id}`, { auth: false })); return 1; }, [id]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function up(e) { try { const urls = await Promise.all([...e.target.files].map(uploadImage)); setF((p) => ({ ...p, images: [...p.images, ...urls] })); } catch (er) { toast.error(er.message); } }
  async function submit(e) {
    e.preventDefault(); if (!f.images.length) return toast.error('Add at least one image'); if (!(+f.price > 0)) return toast.error('Price must be positive'); if (!f.categoryId) return toast.error('Select a category');
    setBusy(true); try { await api(id ? `/listings/${id}` : '/listings', { method: id ? 'PUT' : 'POST', body: f }); toast.success(id ? 'Listing updated (re-sent for approval)' : 'Listing submitted for approval'); router.push('/dashboard/seller/listings'); } catch (er) { toast.error(er.message); } finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="card max-w-2xl space-y-4 p-6"><h1 className="text-2xl font-bold">{id ? 'Edit' : 'Create'} Listing</h1>
    <input required className="input" placeholder="Title" value={f.title} onChange={set('title')} />
    <textarea required minLength={10} rows={4} className="input" placeholder="Description" value={f.description} onChange={set('description')} />
    <div className="grid gap-4 sm:grid-cols-2"><select className="input" value={f.categoryId} onChange={set('categoryId')}><option value="">Category</option>{cats.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
      <select className="input" value={f.condition} onChange={set('condition')}>{['new', 'like-new', 'used', 'refurbished'].map((c) => <option key={c}>{c}</option>)}</select>
      <input required type="number" min="1" className="input" placeholder="Price (৳)" value={f.price} onChange={set('price')} /><input required className="input" placeholder="Location" value={f.location} onChange={set('location')} /></div>
    <div><input type="file" multiple accept="image/*" onChange={up} className="input" /><div className="mt-2 flex flex-wrap gap-2">{f.images.map((u) => <img key={u} src={u} className="h-16 w-20 rounded object-cover" alt="" />)}</div></div>
    <button disabled={busy} className="btn-primary">{busy ? 'Saving…' : 'Save Listing'}</button></form>;
}

export function Profile({ role }) {
  const { data, loading, reload } = useFetch(() => api('/me'));
  const [busy, setBusy] = useState(false);
  if (loading) return <Skeleton className="h-80" />;
  async function save(e) {
    e.preventDefault(); const fd = new FormData(e.target); const body = Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === 'string'));
    setBusy(true); try { const file = fd.get('file'); if (file?.size) body.image = await uploadImage(file); await api('/me', { method: 'PATCH', body }); toast.success('Profile updated'); reload(); } catch (er) { toast.error(er.message); } finally { setBusy(false); }
  }
  return <form onSubmit={save} className="card max-w-xl space-y-4 p-6"><h1 className="text-2xl font-bold">Profile</h1><img src={data.image || `https://api.dicebear.com/7.x/initials/svg?seed=${data.name}`} className="h-20 w-20 rounded-full object-cover" alt="" />
    <input name="file" type="file" accept="image/*" className="input" />
    <input name="name" required defaultValue={data.name} className="input" placeholder="Name" /><input disabled defaultValue={data.email} className="input opacity-60" />
    <input name="phone" defaultValue={data.phone} className="input" placeholder="Phone" /><input name="address" defaultValue={data.address} className="input" placeholder="Address" />
    {role === 'seller' && <><input name="businessName" defaultValue={data.businessName} className="input" placeholder="Business name" /><textarea name="businessDescription" defaultValue={data.businessDescription} className="input" placeholder="Business description" /></>}
    <button disabled={busy} className="btn-primary">{busy ? 'Saving…' : 'Save changes'}</button></form>;
}

export function BecomeSeller() {
  const router = useRouter(); const { data, loading, reload } = useFetch(() => api('/seller-applications/mine')); const [busy, setBusy] = useState(false);
  if (loading) return <Skeleton className="h-60" />;
  const last = data?.[0];
  if (last?.status === 'approved') return <div className="card p-6"><p>Your application is approved!</p><button className="btn-primary mt-3" onClick={async () => { await authClient.getSession({ fetchOptions: { cache: 'no-store' } }); window.location.href = '/dashboard/seller'; }}>Go to Seller Dashboard</button></div>;
  async function submit(e) {
    e.preventDefault(); const fd = new FormData(e.target); setBusy(true);
    try { const file = fd.get('doc'); const nidOrDocument = file?.size ? await uploadImage(file) : null; await api('/seller-applications', { method: 'POST', body: { businessName: fd.get('businessName'), businessDescription: fd.get('businessDescription'), nidOrDocument } }); toast.success('Application submitted'); reload(); } catch (er) { toast.error(er.message); } finally { setBusy(false); }
  }
  return <div className="max-w-xl space-y-5"><h1 className="text-2xl font-bold">Become a Seller</h1>
    {last && <div className="card p-4 text-sm">Latest application: <Badge>{last.status}</Badge> <span className="text-ink/60">submitted {date(last.createdAt)}</span></div>}
    {last?.status !== 'pending' && <form onSubmit={submit} className="card space-y-4 p-6"><input name="businessName" required className="input" placeholder="Business name" /><textarea name="businessDescription" required minLength={10} rows={4} className="input" placeholder="Describe what you sell" />
      <div><label className="label">NID / document (image)</label><input name="doc" type="file" accept="image/*" required className="input" /></div><button disabled={busy} className="btn-primary">{busy ? 'Submitting…' : 'Submit application'}</button></form>}</div>;
}

export function AdminCategories() {
  const { data, loading, reload } = useFetch(() => api('/categories?all=1', { auth: false })); const [f, setF] = useState({ name: '', description: '', image: '', isActive: true }), [edit, setEdit] = useState(null), [ask, setAsk] = useState(null);
  async function save(e) { e.preventDefault(); try { await api(edit ? `/admin/categories/${edit}` : '/admin/categories', { method: edit ? 'PUT' : 'POST', body: f }); toast.success('Saved'); setF({ name: '', description: '', image: '', isActive: true }); setEdit(null); reload(); } catch (er) { toast.error(er.message); } }
  async function del() { try { await api(`/admin/categories/${ask}`, { method: 'DELETE' }); toast.success('Deleted'); reload(); } catch (er) { toast.error(er.message); } setAsk(null); }
  return <div className="space-y-6"><h1 className="text-2xl font-bold">Categories</h1>
    <form onSubmit={save} className="card grid gap-3 p-5 sm:grid-cols-2"><input required className="input" placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /><input className="input" placeholder="Image URL" value={f.image} onChange={(e) => setF({ ...f, image: e.target.value })} /><input className="input sm:col-span-2" placeholder="Description" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.isActive} onChange={(e) => setF({ ...f, isActive: e.target.checked })} />Active</label><button className="btn-primary">{edit ? 'Update' : 'Add'} category</button></form>
    {loading ? <Skeleton className="h-40" /> : <Table rows={data} cols={[['Name', (r) => r.name], ['Description', (r) => r.description], ['Listings', (r) => r.listingCount], ['Active', (r) => <Badge t={r.isActive ? 'green' : 'red'}>{r.isActive ? 'yes' : 'no'}</Badge>],
      ['Actions', (r) => <div className="flex gap-2"><button className="rounded-md bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-700" onClick={() => { setEdit(r._id); setF({ name: r.name, description: r.description, image: r.image, isActive: r.isActive }); }}>Edit</button><button className="rounded-md bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700" onClick={() => setAsk(r._id)}>Delete</button></div>]]} />}
    <Confirm open={!!ask} text="Delete this category?" onNo={() => setAsk(null)} onYes={del} /></div>;
}
