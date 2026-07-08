'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAppSelector } from '@/lib/store/hooks';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) return null;

  return (
    <div
      className="min-h-screen w-full grid place-items-center"
      style={{
        background: 'radial-gradient(120% 100% at 50% 120%, #c11802 0%, #3a0805 30%, #000 68%)',
        font: `400 16px ${FONT}`,
        padding: 16,
      }}
    >
      <div
        className="w-full flex flex-col"
        style={{ maxWidth: 400, gap: 24 }}
      >
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <h1 style={{ font: `700 28px ${FONT}`, color: '#fff', margin: 0 }}>
            Humara Pandit
          </h1>
          <p style={{ color: 'rgba(255,255,255,.5)', margin: '4px 0 0', fontSize: 14 }}>
            Your personal AI astrologer
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
