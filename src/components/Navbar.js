
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Search, ShoppingBag, ChevronDown } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { clearToken } from '@/lib/api';
import ThemeToggle from '@/components/theme-toggle';

const links = [
  ['Home', '/'],
  ['Browse Listings', '/listings'],
  ['Categories', '/categories'],
  ['About Us', '/about'],
  ['Contact', '/contact']
];

export default function Navbar() {
  const { data } = authClient.useSession();
  const user = data?.user;
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState('');

  const dash = user ? `/dashboard/${user.role}` : '/login';

  const logout = async () => {
    await authClient.signOut();
    clearToken();
    setMenu(false);
    router.push('/');
  };

  const search = (e) => {
    e.preventDefault();
    router.push(`/listings?q=${encodeURIComponent(q)}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-sand/95 backdrop-blur">
      <div className="container-x flex h-16 items-center gap-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-bold text-brand-700"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white">
            <ShoppingBag size={18} />
          </span>
          Bechedaw<span className="text-accent">.com</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="ml-4 hidden items-center gap-5 text-sm font-medium lg:flex">
          {links.map(([n, h]) => (
            <Link key={h} href={h} className="hover:text-brand-600">
              {n}
            </Link>
          ))}
        </nav>

        {/* Search */}
        <form
          onSubmit={search}
          className="ml-auto hidden max-w-xs flex-1 md:flex"
        >
          <div className="relative w-full">
            <Search size={16} className="absolute left-3 top-3 text-ink/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products…"
              className="input pl-9"
            />
          </div>
        </form>

        {/* Theme Toggle */}
        <div className="hidden md:block">
          <ThemeToggle />
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenu(!menu)}
                className="flex items-center gap-2"
              >
                <img
                  src={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                  alt=""
                  className="h-9 w-9 rounded-full object-cover"
                />
                <ChevronDown size={14} />
              </button>

              {menu && (
                <div
                  className="card absolute right-0 mt-2 w-52 p-2 text-sm"
                  onClick={() => setMenu(false)}
                >
                  <p className="px-3 py-2 font-semibold">{user.name}</p>

                  <Link className="block rounded px-3 py-2 hover:bg-brand-50" href={dash}>
                    Dashboard
                  </Link>

                  {user.role === 'seller' && (
                    <Link className="block rounded px-3 py-2 hover:bg-brand-50" href="/dashboard/seller/listings">
                      My Listings
                    </Link>
                  )}

                  <Link
                    className="block rounded px-3 py-2 hover:bg-brand-50"
                    href={user.role === 'seller' ? '/dashboard/seller/purchases' : `/dashboard/${user.role}/orders`}
                  >
                    My Orders
                  </Link>

                  <Link
                    className="block rounded px-3 py-2 hover:bg-brand-50"
                    href={`/dashboard/${user.role}/profile`}
                  >
                    Profile Settings
                  </Link>

                  <button
                    onClick={logout}
                    className="block w-full rounded px-3 py-2 text-left text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-outline">Login</Link>
              <Link href="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="ml-auto md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="container-x space-y-3 pb-4 md:hidden">

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Appearance</span>
            <ThemeToggle />
          </div>

          <form onSubmit={search}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products…"
              className="input"
            />
          </form>

          {links.map(([n, h]) => (
            <Link
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="block py-1 font-medium"
            >
              {n}
            </Link>
          ))}

          {user ? (
            <>
              <Link
                href={dash}
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Dashboard
              </Link>

              <button onClick={logout} className="btn-outline w-full">
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link href="/login" className="btn-outline flex-1">Login</Link>
              <Link href="/register" className="btn-primary flex-1">Register</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
