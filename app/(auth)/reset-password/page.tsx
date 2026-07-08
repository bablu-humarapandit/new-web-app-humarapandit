'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { usePasswordForgot } from '@/lib/hooks/use-auth-actions';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const schema = z.object({
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormData = z.infer<typeof schema>;

const inputStyle: React.CSSProperties = {
  width: '100%',
  height: 48,
  padding: '0 16px',
  borderRadius: 12,
  border: '1px solid rgba(255,255,255,.1)',
  background: 'rgba(255,255,255,.05)',
  color: '#fff',
  fontSize: 15,
  font: `400 15px ${FONT}`,
  outline: 'none',
  boxSizing: 'border-box',
};

export default function ResetPasswordPage() {
  const router = useRouter();
  const resetPw = usePasswordForgot();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (form: FormData) => {
    const email = new URLSearchParams(window.location.search).get('email') || '';
    const otp = new URLSearchParams(window.location.search).get('otp') || '';
    if (!email || !otp) {
      router.replace('/forgot-password');
      return;
    }
    resetPw.mutate({ email, otp, newPassword: form.newPassword });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 14, margin: 0, textAlign: 'center' }}>
        Enter your new password.
      </p>

      <div>
        <input
          {...register('newPassword')}
          type="password"
          placeholder="New password (min 6 chars)"
          style={inputStyle}
          autoComplete="new-password"
        />
        {errors.newPassword && <p style={{ color: '#ff6b6b', fontSize: 12, margin: '4px 0 0' }}>{errors.newPassword.message}</p>}
      </div>

      <button
        type="submit"
        disabled={resetPw.isPending}
        className="cursor-pointer"
        style={{
          height: 48,
          borderRadius: 999,
          border: 'none',
          font: `600 16px ${FONT}`,
          color: '#2a0d00',
          background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
          boxShadow: resetPw.isPending ? 'none' : '0 0 0 1px rgba(255,150,70,.25), 0 8px 28px rgba(242,101,30,.45)',
          opacity: resetPw.isPending ? 0.6 : 1,
        }}
      >
        {resetPw.isPending ? 'Resetting...' : 'Reset password'}
      </button>
    </form>
  );
}
