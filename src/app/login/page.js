'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';
export default function Login() {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); const f = new FormData(e.target); setBusy(true);
    const { data, error } = await authClient.signIn.email({ email: f.get('email'), password: f.get('password') });
    setBusy(false);
    if (error) return toast.error(error.message || 'Invalid email or password');
    toast.success('Welcome back!'); router.push(`/dashboard/${data.user.role}`); router.refresh();
  }
  return <div className="container-x grid place-items-center py-16"><form onSubmit={submit} className="card w-full max-w-md space-y-4 p-8"><h1 className="text-3xl font-bold">Login</h1>
    <div><label className="label">Email</label><input name="email" type="email" required className="input" /></div>
    <div><label className="label">Password</label><input name="password" type="password" required className="input" /></div>
    <button disabled={busy} className="btn-primary w-full">{busy ? 'Signing in…' : 'Login'}</button>
    <button type="button" className="btn-outline w-full" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: '/dashboard/user' })}>Continue with Google</button>
    <p className="text-center text-sm">New here? <Link href="/register" className="font-semibold text-brand-600">Create account</Link></p></form></div>;
}
