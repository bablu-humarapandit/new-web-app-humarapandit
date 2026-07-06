'use client';

import { motion } from 'framer-motion';
import type { ContentBlockData } from '@/lib/api';

const EASE = [0.22, 0.61, 0.36, 1] as const;
const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const WRAP = {
  marginTop: 10,
  padding: 12,
  borderRadius: 14,
  background: 'rgba(20,4,2,.5)',
  border: '1px solid rgba(255,120,60,.16)',
} as const;

interface ContentBlockProps {
  block: ContentBlockData;
}

export function ContentBlock({ block }: ContentBlockProps) {
  if (!block) return null;

  if (block.type === 'timeline') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE }}
        style={{ ...WRAP, display: 'flex', gap: 8, overflowX: 'auto' }}
        className="hp-scroll"
      >
        {(block.periods || []).map((p, i) => (
          <div
            key={i}
            className="flex-shrink-0"
            style={{
              minWidth: 110,
              padding: 10,
              borderRadius: 10,
              background: p.is_current ? 'rgba(242,106,18,.22)' : 'rgba(255,255,255,.05)',
              border: p.is_current ? '1px solid rgba(255,140,60,.5)' : '1px solid rgba(255,255,255,.08)',
            }}
          >
            <div style={{ font: `600 13px ${FONT}`, color: '#fff' }}>{p.lord || p.label}</div>
            <div style={{ font: `400 11px ${FONT}`, color: 'rgba(255,255,255,.4)', marginTop: 3 }}>
              {p.start} → {p.end}
            </div>
          </div>
        ))}
      </motion.div>
    );
  }

  if (block.type === 'traits') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE }}
        style={{ ...WRAP, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}
      >
        {(block.items || []).map((it, i) => (
          <div key={i}>
            <div style={{ font: `400 11px ${FONT}`, color: 'rgba(255,255,255,.4)' }}>{it.label}</div>
            <div style={{ font: `500 14px ${FONT}`, color: '#fff' }}>{it.value}</div>
          </div>
        ))}
      </motion.div>
    );
  }

  if (block.type === 'comparison') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE }}
        style={{ ...WRAP }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            font: `600 12px ${FONT}`,
            color: '#ffb643',
            marginBottom: 6,
          }}
        >
          <span>{block.left_label}</span>
          <span>{block.right_label}</span>
        </div>
        {(block.items || []).map((it, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              font: `400 13px ${FONT}`,
              color: '#fff',
              padding: '4px 0',
              borderTop: '1px solid rgba(255,255,255,.06)',
            }}
          >
            <span>{it.left}</span>
            <span>{it.right}</span>
          </div>
        ))}
      </motion.div>
    );
  }

  if (block.type === 'chart_highlight') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE }}
        style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: 6 }}
      >
        {(block.planets || []).map((p, i) => (
          <span
            key={i}
            style={{
              padding: '6px 11px',
              borderRadius: 999,
              font: `500 12px ${FONT}`,
              color: '#2a0d00',
              background: 'linear-gradient(135deg, #ff9c46 0%, #ef6c13 58%, #e15e0a 100%)',
            }}
          >
            {p.planet} · H{p.house}{p.sign ? ' · ' + p.sign : ''}
          </span>
        ))}
      </motion.div>
    );
  }

  if (block.type === 'transit') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE }}
        style={{ ...WRAP, display: 'flex', flexDirection: 'column', gap: 6 }}
      >
        {(block.transits || []).map((tr, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              font: `400 13px ${FONT}`,
              color: '#fff',
            }}
          >
            <span>{tr.planet} — {tr.effect}</span>
            <span style={{ color: '#ffb643' }}>{tr.until}</span>
          </div>
        ))}
      </motion.div>
    );
  }

  if (block.type === 'divisional_chart') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE }}
        style={{ ...WRAP }}
      >
        <div style={{ font: `600 12px ${FONT}`, color: '#ffb643', marginBottom: 6 }}>
          {block.chart_type} · Lagna {block.lagna}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(block.key_placements || []).map((k, i) => (
            <span
              key={i}
              style={{
                padding: '6px 10px',
                borderRadius: 8,
                font: `400 12px ${FONT}`,
                color: '#fff',
                background: 'rgba(255,255,255,.06)',
              }}
            >
              {k.planet} · {k.sign} · H{k.house}
            </span>
          ))}
        </div>
      </motion.div>
    );
  }

  return null;
}
