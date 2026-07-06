'use client';

import { motion } from 'framer-motion';
import { Icon } from './icons';

/* ---------------------------------------------------------------- constants */
const GRAD_ACCENT_BTN = 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)';
const GRAD_ORB = 'radial-gradient(58% 52% at 40% 33%, #ffe0b0 0%, #ffc870 16%, #ff9a3c 38%, #f26a12 62%, #c2470a 82%, #7a1f04 100%)';
const GRAD_USER_BUBBLE = 'linear-gradient(135deg, #ff9c46 0%, #ef6c13 58%, #e15e0a 100%)';
const GLOW_MIC = '0 0 0 1px rgba(255,150,70,.25), 0 8px 28px rgba(242,101,30,.45), 0 0 60px rgba(242,101,30,.35)';
const GLOW_ORB = '0 0 60px rgba(242,101,30,.55), 0 0 140px rgba(226,60,8,.40)';
const GLOW_BUBBLE = '0 6px 22px rgba(232,80,15,.30)';
const EASE = [0.22, 0.61, 0.36, 1] as const;
const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

/* ---------------------------------------------------------------- VoiceOrb */
interface VoiceOrbProps {
  size?: number;
  active?: boolean;
  style?: React.CSSProperties;
}

export function VoiceOrb({ size = 210, active = true, style }: VoiceOrbProps) {
  return (
    <motion.div
      aria-hidden
      className="relative grid place-items-center"
      style={{ width: size, height: size, ...style }}
    >
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '-40%',
          background: 'radial-gradient(circle at 50% 46%, rgba(242,101,30,.42) 0%, rgba(226,60,8,.18) 38%, transparent 66%)',
          filter: 'blur(6px)',
        }}
        animate={active ? { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] } : {}}
        transition={{ duration: 4.2, ease: EASE, repeat: Infinity }}
      />
      <motion.div
        className="relative rounded-full"
        style={{
          width: size,
          height: size,
          background: GRAD_ORB,
          boxShadow: `${GLOW_ORB}, inset -14px -18px 40px rgba(90,20,2,.55), inset 10px 12px 30px rgba(255,225,180,.35)`,
        }}
        animate={active ? { y: [0, -10, 0], scale: [1, 1.03, 1] } : {}}
        transition={{ duration: 4.2, ease: EASE, repeat: Infinity }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(26% 22% at 44% 30%, rgba(255,255,240,.85), transparent 60%)',
            mixBlendMode: 'screen',
          }}
          animate={active ? { x: [0, 6, 0], y: [0, 5, 0] } : {}}
          transition={{ duration: 4.2, ease: EASE, repeat: Infinity }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ---------------------------------------------------------------- MicButton */
interface MicButtonProps {
  size?: number;
  active?: boolean;
  icon?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function MicButton({ size = 56, active = false, icon = 'mic', onClick, style }: MicButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="grid place-items-center rounded-full border-none text-white"
      style={{
        width: size,
        height: size,
        background: GRAD_ACCENT_BTN,
        boxShadow: active ? GLOW_MIC : undefined,
        WebkitTapHighlightColor: 'transparent',
        cursor: 'pointer',
        ...style,
      }}
      whileTap={{ scale: 0.94 }}
      animate={
        active
          ? {
              boxShadow: [
                GLOW_MIC,
                '0 0 0 1px rgba(255,150,70,.45), 0 12px 50px rgba(242,101,30,.7), 0 0 110px rgba(242,101,30,.6)',
                GLOW_MIC,
              ],
            }
          : {}
      }
      transition={{ duration: 4.2, ease: EASE, repeat: Infinity }}
    >
      <Icon name={icon} size={Math.round(size * 0.42)} strokeWidth={2} color="#fff" />
    </motion.button>
  );
}

/* ---------------------------------------------------------------- IconButton */
interface IconButtonProps {
  icon: string;
  size?: number;
  variant?: 'glass' | 'ghost';
  color?: string;
  onClick?: () => void;
}

export function IconButton({ icon, size = 44, variant = 'glass', color = 'rgba(255,255,255,.9)', onClick }: IconButtonProps) {
  const baseStyle: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: 999,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    color,
    WebkitTapHighlightColor: 'transparent',
  };

  const glassStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,.08)',
    border: '1px solid rgba(255,255,255,.12)',
    backdropFilter: 'blur(18px)',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      style={{ ...baseStyle, ...(variant === 'glass' ? glassStyle : { background: 'transparent', border: 'none' }) }}
    >
      <Icon name={icon} size={Math.round(size * 0.5)} color="currentColor" />
    </button>
  );
}

/* ---------------------------------------------------------------- PillButton */
interface PillButtonProps {
  children: React.ReactNode;
  leadingIcon?: string;
  trailingIcon?: string;
  tone?: 'glass' | 'ember';
  onClick?: () => void;
}

export function PillButton({ children, leadingIcon, trailingIcon, tone = 'glass', onClick }: PillButtonProps) {
  const tones: Record<string, React.CSSProperties> = {
    glass: { background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)' },
    ember: { background: 'rgba(120,15,2,.5)', border: '1px solid rgba(255,120,60,.28)' },
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 h-10 px-4 rounded-full whitespace-nowrap cursor-pointer"
      style={{
        font: `500 16px/1 ${FONT}`,
        color: 'rgba(255,255,255,.92)',
        backdropFilter: 'blur(18px)',
        WebkitTapHighlightColor: 'transparent',
        ...tones[tone],
      }}
    >
      {leadingIcon && <Icon name={leadingIcon} size={18} />}
      <span>{children}</span>
      {trailingIcon && <Icon name={trailingIcon} size={16} />}
    </button>
  );
}

/* ---------------------------------------------------------------- Avatar */
interface AvatarProps {
  size?: number;
  style?: React.CSSProperties;
}

export function Avatar({ size = 22, style }: AvatarProps) {
  return (
    <span
      className="inline-block rounded-full flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: GRAD_ORB,
        boxShadow: '0 0 14px rgba(242,101,30,.55), inset 0 1px 2px rgba(255,220,170,.5)',
        ...style,
      }}
    />
  );
}

/* ---------------------------------------------------------------- ChatBubble */
interface ChatBubbleProps {
  from?: 'agent' | 'user';
  children: React.ReactNode;
}

export function ChatBubble({ from = 'agent', children }: ChatBubbleProps) {
  const user = from === 'user';
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: EASE }}
      style={{
        maxWidth: '82%',
        alignSelf: user ? 'flex-end' : 'flex-start',
        padding: '13px 16px',
        borderRadius: 24,
        borderBottomRightRadius: user ? 8 : 24,
        borderBottomLeftRadius: user ? 24 : 8,
        font: `400 16px/1.35 ${FONT}`,
        color: user ? '#2a0d00' : '#fff',
        background: user ? GRAD_USER_BUBBLE : '#050505',
        border: user ? 'none' : '1px solid rgba(255,255,255,.06)',
        boxShadow: user ? GLOW_BUBBLE : 'none',
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- Dots */
export function Dots() {
  return (
    <span aria-hidden>
      {[0, 0.2, 0.4, 0.6].map((d, i) => (
        <motion.span
          key={i}
          className="inline-block"
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 1.4, ease: EASE, repeat: Infinity, delay: d }}
        >
          .
        </motion.span>
      ))}
    </span>
  );
}

/* ---------------------------------------------------------------- StatusBar */
export function StatusBar() {
  return (
    <div
      className="flex items-center justify-between flex-shrink-0 relative z-5"
      style={{
        height: 52,
        padding: '0 30px 0 34px',
        color: '#fff',
        font: `600 16px/1 ${FONT}`,
      }}
    >
      <span style={{ letterSpacing: '.02em' }}>9:41</span>
      <div
        className="absolute"
        style={{
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 122,
          height: 34,
          background: '#000',
          borderRadius: 20,
        }}
      />
      <div className="flex items-center gap-[7px]">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="#fff">
          <rect y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="2" width="3" height="10" rx="1" />
          <rect x="15" width="3" height="12" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="#fff">
          <path d="M8.5 2.4c2.6 0 5 1 6.8 2.7l1.3-1.4A11 11 0 0 0 8.5.4 11 11 0 0 0 .9 3.7l1.3 1.4A9.4 9.4 0 0 1 8.5 2.4z" />
          <path d="M8.5 6c1.5 0 2.9.6 3.9 1.6l1.3-1.4a7.6 7.6 0 0 0-10.4 0L4.6 7.6A5.4 5.4 0 0 1 8.5 6z" />
          <circle cx="8.5" cy="9" r="1.4" />
        </svg>
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
          <rect x="1" y="1" width="21" height="11" rx="3" stroke="#fff" strokeOpacity=".5" />
          <rect x="3" y="3" width="16" height="7" rx="1.5" fill="#fff" />
          <rect x="23.5" y="4.5" width="1.5" height="4" rx=".75" fill="#fff" fillOpacity=".5" />
        </svg>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- PhoneFrame */
const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

interface PhoneFrameProps {
  children: React.ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div
      className="flex-shrink-0 relative"
      style={{
        width: 390,
        maxWidth: '100vw',
        maxHeight: '100vh',
        borderRadius: 54,
        padding: 5,
        background: '#000',
        boxShadow: '0 0 0 2px #1c1c1c, 0 40px 120px rgba(0,0,0,.7)',
        aspectRatio: '390 / 844',
      }}
    >
      <div
        className="w-full h-full overflow-hidden relative flex flex-col"
        style={{ borderRadius: 49, background: '#000' }}
      >
        {children}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            backgroundImage: `url("${GRAIN}")`,
            backgroundSize: '190px 190px',
            opacity: 0.13,
            mixBlendMode: 'overlay',
          }}
        />
        <div
          className="absolute z-20"
          style={{
            bottom: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 134,
            height: 5,
            borderRadius: 3,
            background: 'rgba(255,255,255,.5)',
          }}
        />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- TypingIndicator */
export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex gap-1 items-center self-start pl-0"
      style={{ padding: '14px 16px', borderRadius: 24, background: '#050505' }}
    >
      {[0, 0.15, 0.3].map((d, i) => (
        <motion.span
          key={i}
          className="rounded-full"
          style={{ width: 7, height: 7, background: '#ffb643' }}
          animate={{ y: [0, -3, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, ease: EASE, repeat: Infinity, delay: d }}
        />
      ))}
    </motion.div>
  );
}
