'use client';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { ShoppingBag, Facebook, Instagram, Mail, Phone } from 'lucide-react';
const X = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-label="X"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
export default function Footer() {
  return (
    <footer className="mt-10 bg-ink text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div><div className="flex items-center gap-2 font-display text-xl font-bold text-white"><ShoppingBag size={20} className="text-accent" />Bechedaw.com</div><p className="mt-3 text-sm">A trusted community marketplace to buy and sell pre-owned goods with verified sellers and secure payments.</p>
          <div className="mt-4 flex gap-3"><a href="#" aria-label="X"><X /></a><a href="#" aria-label="Facebook"><Facebook size={18} /></a><a href="#" aria-label="Instagram"><Instagram size={18} /></a></div></div>
        <div><h4 className="mb-3 font-semibold text-white">Quick Links</h4><ul className="space-y-2 text-sm"><li><Link href="/listings">Browse Listings</Link></li><li><Link href="/categories">Categories</Link></li><li><Link href="/become-seller">Become a Seller</Link></li></ul></div>
        <div><h4 className="mb-3 font-semibold text-white">Company</h4><ul className="space-y-2 text-sm"><li><Link href="/about">About Us</Link></li><li><Link href="/contact">Contact</Link></li><li><Link href="/about#terms">Terms</Link></li></ul>
          <p className="mt-4 flex items-center gap-2 text-sm"><Mail size={14} />support@bechedaw.com</p><p className="mt-1 flex items-center gap-2 text-sm"><Phone size={14} />+880 1700-000000</p></div>
        <div><h4 className="mb-3 font-semibold text-white">Newsletter</h4><form onSubmit={(e) => { e.preventDefault(); toast.success('Subscribed!'); e.target.reset(); }} className="flex gap-2"><input required type="email" placeholder="Your email" className="input text-ink" /><button className="btn-accent">Join</button></form></div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} Bechedaw.com. All rights reserved.</p>
    </footer>
  );
}
