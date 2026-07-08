'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { getCredits, claimDailyCredits } from '@/lib/api/users';
import { ArrowLeft, Sparkles } from 'lucide-react';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export default function CreditsPage() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['credits'],
    queryFn: getCredits,
  });

  const claimMutation = useMutation({
    mutationFn: claimDailyCredits,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['credits'] });
      toast.success(`Claimed! You have ${res.credits} credits`);
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Already claimed today');
    },
  });

  return (
    <div style={{ padding: 24, maxWidth: 500, margin: '0 auto', color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <Link href="/" style={{ color: 'rgba(255,255,255,.6)', display: 'flex' }}>
          <ArrowLeft size={22} />
        </Link>
        <h1 style={{ font: `600 20px ${FONT}`, margin: 0 }}>Credits</h1>
      </div>

      {/* Balance card */}
      <div
        style={{
          padding: 28,
          borderRadius: 20,
          background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
          textAlign: 'center',
          marginBottom: 20,
        }}
      >
        <p style={{ font: `400 13px ${FONT}`, color: 'rgba(42,13,0,.7)', margin: 0 }}>Your Balance</p>
        <p style={{ font: `800 48px ${FONT}`, color: '#2a0d00', margin: '4px 0' }}>
          {isLoading ? '...' : data?.credits ?? 0}
        </p>
        <p style={{ font: `500 14px ${FONT}`, color: 'rgba(42,13,0,.6)', margin: 0 }}>credits</p>
      </div>

      {/* Daily claim */}
      <button
        onClick={() => claimMutation.mutate()}
        disabled={claimMutation.isPending}
        className="cursor-pointer"
        style={{
          width: '100%',
          height: 52,
          borderRadius: 14,
          border: '1px solid rgba(255,140,60,.3)',
          background: 'rgba(255,255,255,.06)',
          color: '#ffb643',
          font: `600 15px ${FONT}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          opacity: claimMutation.isPending ? 0.6 : 1,
        }}
      >
        <Sparkles size={18} />
        {claimMutation.isPending ? 'Claiming...' : 'Claim 3 free credits'}
      </button>

      <p style={{ color: 'rgba(255,255,255,.35)', fontSize: 12, textAlign: 'center', marginTop: 8 }}>
        Free credits every day
      </p>

      {/* Buy more link */}
      <Link
        href="/payment/packages"
        style={{
          display: 'block',
          textAlign: 'center',
          marginTop: 28,
          padding: 16,
          borderRadius: 14,
          border: '1px solid rgba(255,140,60,.2)',
          color: '#ffb643',
          font: `500 14px ${FONT}`,
          textDecoration: 'none',
        }}
      >
        Buy more credits →
      </Link>
    </div>
  );
}
