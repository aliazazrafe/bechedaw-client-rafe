'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Menu, X } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { Skeleton } from '@/components/ui';
export const NAV = {
  user: [['Overview', ''], ['My Orders', 'orders'], ['Payments', 'payments'], ['My Reviews', 'reviews'], ['Wishlist', 'wishlist'], ['Become a Seller', 'become-seller'], ['Profile', 'profile']],
  seller: [['Overview', ''], ['My Listings', 'listings'], ['Create Listing', 'listings/create'], ['My Sales', 'sales'], ['My Purchases', 'purchases'], ['Payments', 'payments'], ['Profile', 'profile']],
  admin: [['Overview', ''], ['Users', 'users'], ['Sellers', 'sellers'], ['Listings', 'listings'], ['Categories', 'categories'], ['Orders', 'orders'], ['Transactions', 'transactions'], ['Reviews', 'reviews'], ['Profile', 'profile']],
};
export default function DashLayout({ children }) {
  const { data, isPending } = authClient.useSession(); const path = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  const user = data?.user; const role = path.split('/')[2];
  useEffect(() => { if (isPending) return; if (!user) router.replace('/login'); else if (role !== user.role) router.replace('/unauthorized'); }, [isPending, user, role, router]);
  if (isPending || !user || role !== user.role) return <div className="container-x py-10"><Skeleton className="h-96" /></div>;
  const base = `/dashboard/${role}`;
  return <div className="flex min-h-[80vh]">
    <aside className={`${open ? 'fixed inset-y-0 left-0 z-40 block' : 'hidden'} w-64 shrink-0 border-r border-ink/10 bg-white p-4 lg:static lg:block`}>
      <div className="mb-4 flex items-center justify-between"><p className="flex items-center gap-2 font-display font-bold capitalize text-brand-700"><LayoutDashboard size={18} />{role} panel</p><button className="lg:hidden" onClick={() => setOpen(false)}><X size={18} /></button></div>
      <nav className="space-y-1">{NAV[role].map(([n, s]) => { const href = s ? `${base}/${s}` : base; const on = path === href; return <Link key={n} href={href} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2 text-sm font-medium ${on ? 'bg-brand-600 text-white' : 'hover:bg-brand-50'}`}>{n}</Link>; })}</nav></aside>
    <section className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8"><div className="mb-4 flex items-center justify-between lg:hidden"><button onClick={() => setOpen(true)} className="btn-outline"><Menu size={16} />Menu</button></div>
      <div className="mb-6 hidden items-center justify-end gap-3 lg:flex"><span className="text-sm font-medium">{user.name}</span><img className="h-9 w-9 rounded-full object-cover" alt="" src={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} /></div>
      {children}</section></div>;
}