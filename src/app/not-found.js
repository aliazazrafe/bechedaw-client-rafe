import Link from 'next/link';
export default function NotFound() { return <div className="container-x py-28 text-center"><p className="font-display text-7xl font-bold text-brand-600">404</p><h1 className="mt-3 text-2xl font-semibold">This page could not be found</h1><Link href="/" className="btn-primary mt-6">Back to Home</Link></div>; }
