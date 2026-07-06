'use client';

import { motion } from 'framer-motion';
import { VoiceOrb, Dots } from '@/components/primitives';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const EASE = [0.22, 0.61, 0.36, 1] as const;

interface ReadingScreenProps {
  name?: string;
}

export function ReadingScreen({ name }: ReadingScreenProps) {
  const first = (name || '').trim().split(' ')[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.38, ease: EASE }}
      className="absolute inset-0 flex flex-col items-center"
      style={{
        background:
          'radial-gradient(96% 42% at 50% 1%, #ee7405 0%, #d63104 40%, #6a0a02 66%, transparent 88%), radial-gradient(84% 24% at 50% 100%, #e85e0a 0%, #7a1a03 44%, transparent 76%), #030101',
        paddingTop: 46,
      }}
    >
      <div className="flex flex-col items-center gap-[26px]" style={{ marginTop: 70 }}>
        <div style={{ position: 'relative', width: 210, height: 210 }}>
          <VoiceOrb size={210} style={{ position: 'absolute', inset: 0 }} />
          <div
            className="absolute z-[3]"
            style={{ inset: -22, animation: 'spin 7s linear infinite' }}
          >
            <span
              className="absolute"
              style={{
                top: '50%',
                left: -5,
                width: 16,
                height: 16,
                borderRadius: '50%',
                transform: 'translateY(-50%)',
                background: 'radial-gradient(circle at 34% 30%, #ffe6bf, #ff9a3c 58%, #c2470a)',
                boxShadow: '0 0 16px rgba(255,154,60,.85)',
              }}
            />
          </div>
        </div>

        <span style={{ font: `400 14px ${FONT}`, color: 'rgba(255,255,255,.4)' }}>
          reading your chart<Dots />
        </span>
      </div>

      <p
        className="text-center"
        style={{
          margin: '40px 30px 0',
          font: `600 30px/1.14 ${FONT}`,
          letterSpacing: '-.01em',
        }}
      >
        <span style={{ color: '#fff' }}>
          {first ? `Casting your chart, ${first}. ` : 'Casting your chart. '}
        </span>
        <span style={{ color: 'rgba(255,255,255,.4)' }}>
          Aligning the Navagraha to the moment you arrived.
        </span>
      </p>
    </motion.div>
  );
}
