'use client';

import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { getPackages } from '@/lib/api/payment';
import { openRazorpayCheckout } from '@/lib/razorpay';
import { ArrowLeft, Star, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export default function PackagesPage() {
  const router = useRouter();

  const { data: packages, isLoading } = useQuery({
    queryKey: ['packages'],
    queryFn: getPackages,
  });

  const handleBuy = (packageId: string) => {
    openRazorpayCheckout({
      packageId,
      onSuccess: (data) => {
        toast.success(`Added ${data.creditsAdded} credits!`);
        router.push('/credits');
      },
      onFailure: (error) => {
        toast.error(error);
      },
      onDismiss: () => {
        toast.error('Payment cancelled');
      },
    });
  };

  return (
    <div style={{ padding: 24, maxWidth: 500, margin: '0 auto', color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <Link href="/credits" style={{ color: 'rgba(255,255,255,.6)', display: 'flex' }}>
          <ArrowLeft size={22} />
        </Link>
        <h1 style={{ font: `600 20px ${FONT}`, margin: 0 }}>Buy Credits</h1>
      </div>

      {isLoading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <Loader2 size={24} className="animate-spin" color="rgba(255,255,255,.4)" />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {(packages || []).map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => handleBuy(pkg.id)}
              className="cursor-pointer"
              style={{
                width: '100%',
                padding: 20,
                borderRadius: 16,
                border: pkg.isBestValue ? '1px solid #ffb643' : '1px solid rgba(255,255,255,.1)',
                background: pkg.isBestValue ? 'rgba(255,182,67,.08)' : 'rgba(255,255,255,.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'left',
                position: 'relative',
              }}
            >
              {pkg.isBestValue && (
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    right: 16,
                    padding: '3px 10px',
                    borderRadius: 999,
                    background: '#ffb643',
                    color: '#2a0d00',
                    font: `600 11px ${FONT}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Star size={12} fill="#2a0d00" />
                  Best value
                </div>
              )}
              <div>
                <div style={{ font: `600 18px ${FONT}`, color: '#fff' }}>{pkg.credits} Credits</div>
                <div style={{ font: `400 13px ${FONT}`, color: 'rgba(255,255,255,.45)' }}>{pkg.label}</div>
              </div>
              <div
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
                  color: '#2a0d00',
                  font: `600 15px ${FONT}`,
                }}
              >
                ₹{pkg.price}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
