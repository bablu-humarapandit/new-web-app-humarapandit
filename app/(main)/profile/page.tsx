'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { getProfile, updateProfile } from '@/lib/api/users';
import { useAppSelector } from '@/lib/store/hooks';
import type { Gender } from '@/lib/types';
import { User, ArrowLeft, Camera } from 'lucide-react';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const schema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER'] as const).optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const inputStyle: React.CSSProperties = {
  width: '100%',
  height: 44,
  padding: '0 14px',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,.1)',
  background: 'rgba(255,255,255,.05)',
  color: '#fff',
  fontSize: 14,
  font: `400 14px ${FONT}`,
  outline: 'none',
  boxSizing: 'border-box',
};

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const queryClient = useQueryClient();
  const user = useAppSelector((s) => s.auth.user);

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
    enabled: !!user,
  });

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    values: {
      firstName: profile?.firstName || '',
      lastName: profile?.lastName || '',
      phone: profile?.phone || '',
      gender: (profile?.gender as Gender) || undefined,
      city: profile?.city || '',
      state: profile?.state || '',
      country: profile?.country || '',
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setEditing(false);
      toast.success('Profile updated');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', color: 'rgba(255,255,255,.5)' }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ padding: 24, maxWidth: 500, margin: '0 auto', color: '#fff' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <Link href="/" style={{ color: 'rgba(255,255,255,.6)', display: 'flex' }}>
          <ArrowLeft size={22} />
        </Link>
        <h1 style={{ font: `600 20px ${FONT}`, margin: 0 }}>Profile</h1>
        <div style={{ flex: 1 }} />
        <button
          onClick={() => setEditing(!editing)}
          className="cursor-pointer"
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            border: '1px solid rgba(255,140,60,.3)',
            background: 'rgba(255,255,255,.07)',
            color: '#ffb643',
            font: `500 13px ${FONT}`,
          }}
        >
          {editing ? 'Cancel' : 'Edit'}
        </button>
      </div>

      {/* Avatar */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {profile?.image ? (
            <img src={profile.image} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <User size={36} color="#fff" />
          )}
          {editing && (
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: '#f26a12',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Camera size={14} color="#fff" />
            </div>
          )}
        </div>
      </div>

      {/* Email (read-only) */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>Email</label>
        <div style={{ ...inputStyle, display: 'flex', alignItems: 'center', color: 'rgba(255,255,255,.4)' }}>
          {profile?.email}
        </div>
      </div>

      {editing ? (
        <form
          onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>First Name</label>
              <input {...form.register('firstName')} style={inputStyle} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>Last Name</label>
              <input {...form.register('lastName')} style={inputStyle} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>Phone</label>
            <input {...form.register('phone')} placeholder="Phone" style={inputStyle} />
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>Gender</label>
            <select {...form.register('gender')} style={inputStyle}>
              <option value="">Select</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>City</label>
              <input {...form.register('city')} placeholder="City" style={inputStyle} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>State</label>
              <input {...form.register('state')} placeholder="State" style={inputStyle} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }}>Country</label>
            <input {...form.register('country')} placeholder="Country" style={inputStyle} />
          </div>

          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="cursor-pointer"
            style={{
              height: 46,
              borderRadius: 999,
              border: 'none',
              font: `600 15px ${FONT}`,
              color: '#2a0d00',
              background: 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)',
              marginTop: 8,
              opacity: updateMutation.isPending ? 0.6 : 1,
            }}
          >
            {updateMutation.isPending ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Field label="Name" value={`${profile?.firstName || ''} ${profile?.lastName || ''}`.trim() || '—'} />
          <Field label="Phone" value={profile?.phone || '—'} />
          <Field label="Gender" value={profile?.gender || '—'} />
          <Field label="Location" value={[profile?.city, profile?.state, profile?.country].filter(Boolean).join(', ') || '—'} />
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', marginBottom: 4 }}>{label}</div>
      <div
        style={{
          width: '100%',
          height: 44,
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          borderRadius: 10,
          border: '1px solid rgba(255,255,255,.08)',
          background: 'rgba(255,255,255,.03)',
          color: 'rgba(255,255,255,.8)',
          fontSize: 14,
          font: `400 14px ${FONT}`,
          boxSizing: 'border-box',
        }}
      >
        {value}
      </div>
    </div>
  );
}
