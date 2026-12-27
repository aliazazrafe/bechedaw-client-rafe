'use client';
import { toast } from 'react-hot-toast';
import { Mail, Phone, MapPin } from 'lucide-react';
export default function Contact() {
  return <div className="container-x grid gap-10 py-12 md:grid-cols-2"><div><h1 className="text-4xl font-bold">Contact Us</h1><p className="mt-3 text-ink/70">Questions about an order or your seller application? We&apos;re here to help.</p>
    <ul className="mt-6 space-y-3"><li className="flex gap-3"><Mail className="text-brand-600" />support@bechedaw.com</li><li className="flex gap-3"><Phone className="text-brand-600" />+880 1700-000000</li><li className="flex gap-3"><MapPin className="text-brand-600" />Dhaka, Bangladesh</li></ul></div>
    <form onSubmit={(e) => { e.preventDefault(); toast.success('Message sent! We will reply soon.'); e.target.reset(); }} className="card space-y-4 p-6">
      <input required className="input" placeholder="Your name" /><input required type="email" className="input" placeholder="Email" /><textarea required minLength={10} rows={5} className="input" placeholder="Message" /><button className="btn-primary w-full">Send Message</button></form></div>;
}
