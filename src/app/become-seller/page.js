'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
export default function BecomeSeller() {
  const { data, isPending } = authClient.useSession(); const router = useRouter();
  useEffect(() => { if (isPending) return; router.replace(data?.user ? (data.user.role === 'seller' ? '/dashboard/seller' : '/dashboard/user/become-seller') : '/register'); }, [data, isPending, router]);
  return <div className="container-x py-24 text-center">Redirecting…</div>;
}
