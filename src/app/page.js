'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { UserPlus, PackagePlus, CreditCard, Star, ShieldCheck, BadgeCheck, Lock, MessagesSquare, Bot, Laptop, Armchair, Car, BookOpen, Shirt, Refrigerator, ArrowRight } from 'lucide-react';
import { publicApi } from '@/lib/api';
import { useFetch, Skeleton, Empty, Stars } from '@/components/ui';
import ListingCard from '@/components/ListingCard';
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };
const icons = { Electronics: Laptop, Furniture: Armchair, Vehicles: Car, Books: BookOpen, Fashion: Shirt, 'Home Appliances': Refrigerator };
const steps = [[UserPlus, 'Create your account', 'Sign up as a Buyer or a Seller.'], [PackagePlus, 'List or browse', 'Post what you no longer need or discover great deals.'], [CreditCard, 'Pay securely', 'Complete a verified online transaction.'], [Star, 'Receive & review', 'Get your item and rate the seller.']];
const why = [[BadgeCheck, 'Verified Sellers', 'Every seller is approved by our admins.'], [ShieldCheck, 'Moderated Listings', 'Listings are reviewed before going live.'], [Lock, 'Secure Payments', 'Server-verified payments via Stripe.'], [MessagesSquare, 'Community Reviews', 'Ratings build real seller trust.'], [Bot, 'AI Shopping Assistant', 'Find products faster with chat.']];
export default function Home() {
  const feat = useFetch(() => publicApi('/listings?featured=true&limit=6'));
  const cats = useFetch(() => publicApi('/categories'));
  const tests = useFetch(() => publicApi('/testimonials'));
  return (<>
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent">TRUSTED SECOND-HAND MARKETPLACE</span>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">Give pre-owned goods a <span className="text-accent">second story</span>.</h1>
          <p className="mt-5 max-w-lg text-white/80">Bechedaw.com replaces chaotic social-media groups with verified sellers, moderated listings, searchable categories and secure payments — all in one community marketplace.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/become-seller" className="btn-accent">Start Selling</Link><Link href="/listings" className="btn border border-white/40 text-white hover:bg-white/10">Explore Listings <ArrowRight size={16} /></Link></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="grid grid-cols-3 gap-3">
          {[Laptop, Armchair, Car, BookOpen, Shirt, Refrigerator].map((I, i) => <div key={i} className={`grid aspect-square place-items-center rounded-2xl ${i % 2 ? 'bg-accent text-ink' : 'bg-white/10'}`}><I size={44} /></div>)}
        </motion.div>
      </div>
    </section>

    <section className="section container-x"><motion.div {...fade}><h2 className="text-3xl font-bold">Featured Listings</h2><p className="text-ink/60">Hand-picked, admin-approved items.</p></motion.div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {feat.loading ? [...Array(3)].map((_, i) => <Skeleton key={i} className="h-96" />) : feat.data?.items?.map((l) => <ListingCard key={l._id} l={l} />)}
      </div>
      {!feat.loading && !feat.data?.items?.length && <Empty text="No featured listings yet. Check back soon!" />}
    </section>

    <section className="section bg-white"><div className="container-x"><motion.h2 {...fade} className="text-center text-3xl font-bold">How Bechedaw.com Works</motion.h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([I, t, d], i) => <motion.div key={t} {...fade} transition={{ delay: i * 0.1 }} className="card h-full p-6 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-brand-700"><I /></div><p className="mt-1 text-xs font-bold text-accent">STEP {i + 1}</p><h3 className="mt-1 font-semibold">{t}</h3><p className="mt-1 text-sm text-ink/60">{d}</p></motion.div>)}</div></div></section>

    <section className="section container-x"><motion.h2 {...fade} className="text-3xl font-bold">Popular Categories</motion.h2>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {cats.loading ? [...Array(6)].map((_, i) => <Skeleton key={i} className="h-36" />) : cats.data?.map((c) => { const I = icons[c.name] || PackagePlus; return <Link key={c._id} href={`/categories/${c._id}`} className="card flex h-36 flex-col items-center justify-center gap-2 transition hover:-translate-y-1 hover:border-brand-600"><I className="text-brand-600" size={30} /><span className="text-center text-sm font-semibold">{c.name}</span><span className="text-xs text-ink/50">{c.listingCount} items</span></Link>; })}
      </div></section>

    <section className="section bg-brand-50"><div className="container-x"><motion.h2 {...fade} className="text-center text-3xl font-bold">Why Choose Bechedaw.com?</motion.h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{why.map(([I, t, d]) => <motion.div key={t} {...fade} className="card h-full p-5"><I className="text-brand-600" /><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-ink/60">{d}</p></motion.div>)}</div></div></section>

    {tests.data?.length > 0 && <section className="section container-x"><h2 className="text-3xl font-bold">What our community says</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{tests.data.slice(0, 3).map((t) => <div key={t._id} className="card h-full p-6"><Stars value={t.rating} /><p className="mt-3 text-sm">&ldquo;{t.comment}&rdquo;</p><p className="mt-3 text-sm font-semibold">{t.reviewerName}</p></div>)}</div></section>}

    <section className="container-x pb-6"><div className="rounded-2xl bg-ink px-8 py-14 text-center text-white"><h2 className="text-3xl font-bold">Got something you no longer need?</h2><p className="mx-auto mt-3 max-w-xl text-white/70">Turn it into cash. Apply to become a verified seller in minutes.</p><Link href="/become-seller" className="btn-accent mt-6">Start Selling</Link></div></section>
  </>);
}
