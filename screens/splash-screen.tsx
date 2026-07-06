'use client';

import { motion } from 'framer-motion';
import { VoiceOrb } from '@/components/primitives';

const EASE = [0.22, 0.61, 0.36, 1] as const;

interface SplashScreenProps {
  onBegin: () => void;
  tagline?: string;
}

export function SplashScreen({ onBegin, tagline = 'your personal astrologer' }: SplashScreenProps) {
  return (
    <motion.div
      key="splash"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.38, ease: EASE }}
      onClick={onBegin}
      className="absolute inset-0 cursor-pointer flex flex-col items-center justify-center"
      style={{
        background: 'radial-gradient(125% 76% at 50% 2%, #ee7a03 0%, #e85f0a 22%, #a81404 46%, #3a0403 68%, #060101 88%, #000 100%)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(120% 80% at 50% 132%, #e8500f 0%, #a8300a 32%, transparent 70%)',
          opacity: 0.5,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(70% 50% at 50% 46%, transparent 40%, rgba(0,0,0,.45) 100%)',
        }}
      />

      <div className="relative flex flex-col items-center">
        <div
          className="relative grid place-items-center"
          style={{ width: 180, height: 168, marginBottom: 30 }}
        >
          <motion.div
            className="absolute"
            style={{
              bottom: 4,
              left: '50%',
              width: 96,
              height: 16,
              transform: 'translateX(-50%)',
              borderRadius: '50%',
              background: 'radial-gradient(closest-side, rgba(226,60,8,.45), transparent)',
              filter: 'blur(4px)',
            }}
            animate={{ opacity: [0.5, 0.28, 0.5], scale: [1, 0.8, 1] }}
            transition={{ duration: 6, ease: EASE, repeat: Infinity }}
          />
          <motion.div
            className="relative"
            style={{ width: 120, height: 120 }}
            animate={{ x: [0, 7, 0, -7, 0], y: [0, -9, -14, -9, 0] }}
            transition={{ duration: 6, ease: EASE, repeat: Infinity }}
          >
            <div
              className="absolute inset-0 rounded-full overflow-hidden z-[2]"
              style={{ animation: 'spin 14s linear infinite' }}
            >
              <div
                className="absolute"
                style={{
                  top: '14%',
                  left: '18%',
                  width: '42%',
                  height: '30%',
                  borderRadius: '50%',
                  background: 'radial-gradient(closest-side, rgba(255,244,214,.85), transparent 70%)',
                  mixBlendMode: 'screen',
                }}
              />
            </div>
            <VoiceOrb size={120} style={{ position: 'absolute', inset: 0 }} />
            <div
              className="absolute z-[3]"
              style={{ inset: -18, animation: 'spin 9s linear infinite' }}
            >
              <span
                className="absolute"
                style={{
                  top: '50%',
                  left: -3,
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  transform: 'translateY(-50%)',
                  background: 'radial-gradient(circle at 35% 30%, #ffe6bf, #ff9a3c 60%, #c2470a)',
                  boxShadow: '0 0 10px rgba(255,154,60,.8)',
                }}
              />
            </div>
          </motion.div>
        </div>

        <motion.h1
          className="m-0 font-hanken"
          style={{
            font: '700 56px/1.02 var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            letterSpacing: '-.02em',
            color: '#fff',
            textShadow: '0 2px 30px rgba(0,0,0,.35)',
          }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.12 }}
        >
          humara pandit
        </motion.h1>

        <motion.div
          className="h-[1px]"
          style={{
            width: 72,
            marginTop: 22,
            background: 'linear-gradient(90deg, transparent, #ffb643 50%, transparent)',
            transformOrigin: 'left center',
          }}
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.32 }}
        />

        <motion.span
          className="mt-[22px] font-hanken"
          style={{
            font: '500 13px/1 var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            color: 'rgba(255,255,255,.62)',
            textTransform: 'uppercase',
            letterSpacing: '.34em',
            paddingLeft: '.34em',
          }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.44 }}
        >
          {tagline}
        </motion.span>
      </div>

      <motion.span
        className="absolute font-hanken"
        style={{
          bottom: 58,
          font: '500 11px/1 var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          color: 'rgba(255,255,255,.4)',
          letterSpacing: '.22em',
          textTransform: 'uppercase',
        }}
        animate={{ opacity: [0.35, 0.85, 0.35] }}
        transition={{ duration: 2.6, ease: EASE, repeat: Infinity }}
      >
        tap to begin
      </motion.span>
    </motion.div>
  );
}
