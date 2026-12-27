'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';
import { uploadImage } from '@/lib/utils';
export default function Register() {
  const router = useRouter(); const [busy, setBusy] = useState(false), [role, setRole] = useState('user'), [errs, setErrs] = useState({});
  async function submit(e) {
    e.preventDefault(); const f = new FormData(e.target); const er = {};
    const name = f.get('name').trim(), email = f.get('email'), password = f.get('password');
    if (name.length < 2) er.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = 'Enter a valid email';
    if (password.length < 6 || !/[a-z]/.test(password) || !/[A-Z]/.test(password)) er.password = 'Min 6 chars with one uppercase and one lowercase letter';
    setErrs(er); if (Object.keys(er).length) return;
    setBusy(true);
    try {
      const file = f.get('image'); const image = file?.size ? await uploadImage(file) : undefined;
      const { error } = await authClient.signUp.email({ name, email, password, image, role });
      if (error) throw new Error(error.message?.includes('exist') ? 'Email already registered' : error.message);
      toast.success(role === 'seller' ? 'Registered! Your seller account awaits admin approval.' : 'Account created!');
      router.push(`/dashboard/${role}`); router.refresh();
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }
  const E = ({ k }) => errs[k] ? <p className="mt-1 text-xs text-red-600">{errs[k]}</p> : null;
  return <div className="container-x grid place-items-center py-12"><form onSubmit={submit} className="card w-full max-w-md space-y-4 p-8"><h1 className="text-3xl font-bold">Create account</h1>
    <div className="grid grid-cols-2 gap-2">{[['user', 'I want to Buy'], ['seller', 'I want to Sell']].map(([v, t]) => <button key={v} type="button" onClick={() => setRole(v)} className={`rounded-lg border-2 py-3 text-sm font-semibold ${role === v ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-ink/10'}`}>{t}</button>)}</div>
    <div><label className="label">Name</label><input name="name" className="input" /><E k="name" /></div>
    <div><label className="label">Email</label><input name="email" type="email" className="input" /><E k="email" /></div>
    <div><label className="label">Password</label><input name="password" type="password" className="input" /><E k="password" /></div>
    <div><label className="label">Profile image</label><input name="image" type="file" accept="image/*" className="input" /></div>
    <button disabled={busy} className="btn-primary w-full">{busy ? 'Creating…' : 'Register'}</button>
    <p className="text-center text-sm">Have an account? <Link href="/login" className="font-semibold text-brand-600">Login</Link></p></form></div>;
}
