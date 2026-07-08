'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useVerifyOtp, useVerifyOtpLogin } from '@/lib/hooks/use-auth-actions';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export default function VerifyOtpPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const purpose = searchParams.get('purpose') || '';

  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const verifyOtp = useVerifyOtp();
  const verifyOtpLogin = useVerifyOtpLogin();

  const isPasswordReset = purpose === 'password-reset';
  const isPending = verifyOtp.isPending || verifyOtpLogin.isPending;

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev?.focus();
    }
  };

  const handleSubmit = () => {
    const code = otp.join('');
    if (code.length !== 6) return;

    if (isPasswordReset) {
      verifyOtpLogin.mutate({ email, otp: code, purpose: 'password-reset' });
    } else {
      verifyOtp.mutate({ email, otp: code });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 14, margin: 0 }}>
          Enter the 6-digit code sent to
        </p>
        <p style={{ color: '#ffb643', fontSize: 15, fontWeight: 600, margin: '4px 0 0' }}>{email}</p>
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        {otp.map((digit, i) => (
          <input
            key={i}
            id={`otp-${i}`}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            maxLength={1}
            inputMode="numeric"
            autoComplete="one-time-code"
            style={{
              width: 48,
              height: 56,
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,.15)',
              background: 'rgba(255,255,255,.06)',
              color: '#fff',
              fontSize: 24,
              font: `600 24px ${FONT}`,
              textAlign: 'center',
              outline: 'none',
            }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={isPending || otp.join('').length !== 6}
        className="cursor-pointer"
        style={{
          height: 48,
          borderRadius: 999,
          border: 'none',
          font: `600 16px ${FONT}`,
          color: '#2a0d00',
          background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
          boxShadow: isPending ? 'none' : '0 0 0 1px rgba(255,150,70,.25), 0 8px 28px rgba(242,101,30,.45)',
          opacity: isPending || otp.join('').length !== 6 ? 0.6 : 1,
        }}
      >
        {isPending ? 'Verifying...' : isPasswordReset ? 'Verify & Reset' : 'Verify email'}
      </button>
    </div>
  );
}
