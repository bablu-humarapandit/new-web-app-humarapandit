'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { useRegister } from '@/lib/hooks/use-auth-actions';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const schema = z.object({
  firstName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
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

export default function RegisterPage() {
  const registerMutation = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (form: FormData) => registerMutation.mutate(form);

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <input {...register('firstName')} placeholder="First Name" style={inputStyle} autoComplete="given-name" />
        {errors.firstName && <p style={{ color: '#ff6b6b', fontSize: 12, margin: '4px 0 0' }}>{errors.firstName.message}</p>}
      </div>

      <div>
        <input {...register('email')} placeholder="Email" style={inputStyle} autoComplete="email" />
        {errors.email && <p style={{ color: '#ff6b6b', fontSize: 12, margin: '4px 0 0' }}>{errors.email.message}</p>}
      </div>

      <div>
        <input
          {...register('password')}
          type="password"
          placeholder="Password (min 6 chars)"
          style={inputStyle}
          autoComplete="new-password"
        />
        {errors.password && <p style={{ color: '#ff6b6b', fontSize: 12, margin: '4px 0 0' }}>{errors.password.message}</p>}
      </div>

      <button
        type="submit"
        disabled={registerMutation.isPending}
        className="cursor-pointer"
        style={{
          height: 48,
          borderRadius: 999,
          border: 'none',
          font: `600 16px ${FONT}`,
          color: '#2a0d00',
          background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
          boxShadow: registerMutation.isPending ? 'none' : '0 0 0 1px rgba(255,150,70,.25), 0 8px 28px rgba(242,101,30,.45)',
          opacity: registerMutation.isPending ? 0.6 : 1,
        }}
      >
        {registerMutation.isPending ? 'Creating account...' : 'Create account'}
      </button>

      <p style={{ textAlign: 'center', color: 'rgba(255,255,255,.5)', fontSize: 13 }}>
        Already have an account?{' '}
        <Link href="/login" style={{ color: '#ffb643', textDecoration: 'none' }}>
          Sign in
        </Link>
      </p>
    </form>
  );
}
