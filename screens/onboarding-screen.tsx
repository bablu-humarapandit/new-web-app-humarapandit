'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

interface OnboardingData {
  name: string;
  dob: string;
  time: string;
  place: string;
}

interface OnboardingScreenProps {
  onSubmit: (data: OnboardingData) => void;
  error?: string;
}

function FormField({
  label,
  value,
  onChange,
  type,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type: string;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span
        style={{
          font: `500 12px/1 ${FONT}`,
          color: 'rgba(255,255,255,.4)',
          textTransform: 'uppercase',
          letterSpacing: '.14em',
        }}
      >
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full"
        style={{
          height: 52,
          padding: '0 16px',
          borderRadius: 18,
          outline: 'none',
          background: 'rgba(255,255,255,.06)',
          border: '1px solid rgba(255,255,255,.12)',
          color: '#fff',
          font: `400 16px ${FONT}`,
          colorScheme: 'dark',
        }}
        onFocus={(e) => (e.target.style.borderColor = 'rgba(255,140,60,.6)')}
        onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,.12)')}
      />
    </label>
  );
}

export function OnboardingScreen({ onSubmit, error }: OnboardingScreenProps) {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const ready = name && dob && time && place && !submitting;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    setSubmitting(true);
    onSubmit({ name, dob, time, place });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 0.61, 0.36, 1] }}
      className="absolute inset-0 overflow-y-auto flex flex-col"
      style={{
        background: 'linear-gradient(180deg, #b83e08 0%, #7a1f05 20%, #2a0805 48%, #0a0201 74%, #000 100%)',
        paddingTop: 12,
      }}
    >
      <form onSubmit={handleSubmit} className="flex flex-col flex-1">
        <div style={{ padding: '0 26px', position: 'relative' }}>
          <h1
            className="m-0"
            style={{
              font: `700 30px/1.1 ${FONT}`,
              letterSpacing: '-.02em',
              color: '#fff',
            }}
          >
            Tell me when you arrived.
          </h1>
          <p
            className="m-0 mt-[14px]"
            style={{
              font: `400 16px/1.35 ${FONT}`,
              color: 'rgba(255,255,255,.62)',
              maxWidth: 300,
            }}
          >
            Your birth details cast the chart. I&apos;ll read it before we speak.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: '30px 26px 0' }}>
          <FormField label="Full name" value={name} onChange={setName} type="text" placeholder="e.g. Aarav Sharma" />
          <FormField label="Date of birth" value={dob} onChange={setDob} type="date" />
          <FormField label="Time of birth" value={time} onChange={setTime} type="time" />
          <FormField label="Place of birth" value={place} onChange={setPlace} type="text" placeholder="City, Country" />
          {error && (
            <motion.span
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ font: `400 13px ${FONT}`, color: '#ff9a6a' }}
            >
              {error}
            </motion.span>
          )}
        </div>

        <div style={{ flex: 1, minHeight: 20 }} />

        <div style={{ padding: '0 22px calc(env(safe-area-inset-bottom) + 26px)' }}>
          <button
            type="submit"
            disabled={!ready}
            className="w-full"
            style={{
              height: 56,
              borderRadius: 999,
              border: 'none',
              font: `600 17px/1 ${FONT}`,
              color: ready ? '#2a0d00' : 'rgba(255,255,255,.4)',
              background: ready
                ? 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)'
                : 'rgba(255,255,255,.08)',
              boxShadow: ready
                ? '0 0 0 1px rgba(255,150,70,.25), 0 8px 28px rgba(242,101,30,.45), 0 0 60px rgba(242,101,30,.35)'
                : 'none',
              cursor: ready ? 'pointer' : 'default',
              transition: 'opacity 0.2s',
            }}
          >
            {submitting ? 'Reading your chart...' : 'Read my chart'}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
