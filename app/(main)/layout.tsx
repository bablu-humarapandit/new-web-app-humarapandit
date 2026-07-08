'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/store/hooks';

const protectedPaths = ['/profile', '/credits', '/payment', '/chat/history'];

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAppSelector((s) => s.auth);

  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (isLoading) return;
    if (isProtected && !isAuthenticated) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isProtected, isAuthenticated, isLoading, router, pathname]);

  if (isProtected && isLoading) return null;

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background:
          pathname === '/'
            ? undefined
            : 'radial-gradient(120% 100% at 50% 120%, #c11802 0%, #3a0805 30%, #000 68%)',
        font: 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {children}
    </div>
  );
}
