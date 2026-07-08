'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { usePasswordForgotRequest } from '@/lib/hooks/use-auth-actions';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const schema = z.object({ email: z.string().email('Invalid email') });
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

export default function ForgotPasswordPage() {
  const forgotReq = usePasswordForgotRequest();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (form: FormData) => forgotReq.mutate(form);

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 14, margin: 0, textAlign: 'center' }}>
        Enter your email and we'll send you an OTP to reset your password.
      </p>

      <div>
        <input {...register('email')} placeholder="Email" style={inputStyle} autoComplete="email" />
        {errors.email && <p style={{ color: '#ff6b6b', fontSize: 12, margin: '4px 0 0' }}>{errors.email.message}</p>}
      </div>

      <button
        type="submit"
        disabled={forgotReq.isPending}
        className="cursor-pointer"
        style={{
          height: 48,
          borderRadius: 999,
          border: 'none',
          font: `600 16px ${FONT}`,
          color: '#2a0d00',
          background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
          boxShadow: forgotReq.isPending ? 'none' : '0 0 0 1px rgba(255,150,70,.25), 0 8px 28px rgba(242,101,30,.45)',
          opacity: forgotReq.isPending ? 0.6 : 1,
        }}
      >
        {forgotReq.isPending ? 'Sending OTP...' : 'Send OTP'}
      </button>

      <p style={{ textAlign: 'center', color: 'rgba(255,255,255,.5)', fontSize: 13 }}>
        Remember your password?{' '}
        <Link href="/login" style={{ color: '#ffb643', textDecoration: 'none' }}>
          Sign in
        </Link>
      </p>
    </form>
  );
}
