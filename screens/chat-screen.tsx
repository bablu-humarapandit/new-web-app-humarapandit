'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Avatar, ChatBubble, MicButton, TypingIndicator } from '@/components/primitives';
import { Icon } from '@/components/icons';
import { ContentBlock } from '@/components/content-block';
import type { ContentBlockData } from '@/lib/api';
import type { ChatMessage } from '@/lib/types';
import Link from 'next/link';
import { User, Coins, History } from 'lucide-react';
import { useSocketChat } from '@/lib/hooks/use-socket-chat';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const EASE = [0.22, 0.61, 0.36, 1] as const;

const GRAD_ACCENT = 'radial-gradient(120% 120% at 32% 24%, #ffb643 0%, #f26a12 52%, #c2470a 100%)';
const GLOW_ACTIVE = '0 0 0 1px rgba(255,150,70,.25), 0 8px 28px rgba(242,101,30,.45), 0 0 60px rgba(242,101,30,.35)';

interface Message {
  from: 'user' | 'agent';
  text: string;
  blocks?: ContentBlockData[];
  followups?: string[];
  deeperLayer?: string;
  closingHook?: string;
}

interface ChatScreenProps {
  opening: string;
  chips?: string[];
  chart?: { chart_id: string } | null;
  userId?: string | null;
  onClose: () => void;
  initialMessages?: { from: 'user' | 'agent'; text: string }[];
}

export function ChatScreen({ opening, chips = [], chart, userId, onClose, initialMessages }: ChatScreenProps) {
  const [msgs, setMsgs] = useState<Message[]>(
    () => (initialMessages || []).map((m) => ({ from: m.from, text: m.text }))
  );
  const [chipRow, setChipRow] = useState<string[]>(chips);
  const [busy, setBusy] = useState(false);
  const [paywall, setPaywall] = useState(false);
  const [input, setInput] = useState('');
  const scroller = useRef<HTMLDivElement>(null);
  const msgsRef = useRef<Message[]>(msgs);
  msgsRef.current = msgs;

  const { streamingText, isStreaming, sendMessage, cancelStream } = useSocketChat({
    chartData: chart ? { chart_id: chart.chart_id } : {},
  });

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, streamingText, busy]);

  const handleSend = useCallback(
    (text: string) => {
      if (!text || busy || isStreaming) return;
      setInput('');
      setChipRow([]);
      setBusy(true);
      setPaywall(false);

      setMsgs((m) => [...m, { from: 'user', text }]);

      const currentMsgs = msgsRef.current;
      const chatMessages = currentMsgs.map((m) => ({
        role: m.from === 'user' ? 'user' as const : 'assistant' as const,
        content: m.text,
      }));

      sendMessage(
        chatMessages,
        (response) => {
          const msg: Message = { from: 'agent', text: response.text };
          if (response.blocks?.length) msg.blocks = response.blocks;
          if (response.followups?.length) msg.followups = response.followups;
          if (response.deeperLayer) msg.deeperLayer = response.deeperLayer;
          if (response.closingHook) msg.closingHook = response.closingHook;
          setMsgs((prev) => [...prev, msg]);
          setBusy(false);
        },
        (err) => {
          if (err?.toLowerCase?.()?.includes?.('credit') || err?.toLowerCase?.()?.includes?.('insufficient')) {
            setPaywall(true);
          } else {
            setMsgs((m) => [
              ...m,
              { from: 'agent', text: err || 'Connection lost. Try again.' },
            ]);
          }
          setBusy(false);
        }
      );
    },
    [busy, isStreaming, sendMessage]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input.trim());
  };

  const showStreaming = isStreaming || (streamingText && busy);

  const renderAgentText = (text: string, deeperLayer?: string, closingHook?: string) => {
    const paragraphs = text.split('\n\n');
    const parts: React.ReactNode[] = paragraphs.map((p, j) => (
      <div key={`p-${j}`} style={{ marginTop: j ? 8 : 0 }}>
        {p}
      </div>
    ));

    if (deeperLayer) {
      parts.push(
        <div
          key="deeper"
          style={{ marginTop: 12, padding: '10px 12px', borderRadius: 10, background: 'rgba(255,182,67,.08)', border: '1px solid rgba(255,182,67,.2)' }}
        >
          <div style={{ font: `600 11px ${FONT}`, color: '#ffb643', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Deeper insight
          </div>
          <div style={{ font: `400 14px ${FONT}`, color: 'rgba(255,255,255,.85)', fontStyle: 'italic' }}>
            {deeperLayer}
          </div>
        </div>
      );
    }

    if (closingHook) {
      parts.push(
        <div key="hook" style={{ marginTop: 12, font: `500 13px ${FONT}`, color: '#ffb643' }}>
          {closingHook}
        </div>
      );
    }

    return parts;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.38, ease: EASE }}
      className="absolute inset-0 flex flex-col"
      style={{
        background:
          'radial-gradient(150% 26% at 50% 5%, #f0862f 0%, #e05e10 30%, #b53308 46%, #3a0f04 66%, transparent 84%), #030101',
      }}
    >
      {/* header */}
      <div style={{ padding: '12px 12px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <Link
            href="/profile"
            className="inline-flex items-center justify-center"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backdropFilter: 'blur(18px)',
              background: 'rgba(120,15,2,.5)',
              border: '1px solid rgba(255,120,60,.28)',
              color: 'rgba(255,255,255,.7)',
            }}
          >
            <User size={16} />
          </Link>
          <Link
            href="/credits"
            className="inline-flex items-center justify-center"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backdropFilter: 'blur(18px)',
              background: 'rgba(120,15,2,.5)',
              border: '1px solid rgba(255,120,60,.28)',
              color: 'rgba(255,255,255,.7)',
            }}
          >
            <Coins size={16} />
          </Link>
          <Link
            href="/chat/history"
            className="inline-flex items-center justify-center"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backdropFilter: 'blur(18px)',
              background: 'rgba(120,15,2,.5)',
              border: '1px solid rgba(255,120,60,.28)',
              color: 'rgba(255,255,255,.7)',
            }}
          >
            <History size={16} />
          </Link>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {showStreaming && (
            <button
              type="button"
              onClick={cancelStream}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full cursor-pointer whitespace-nowrap"
              style={{
                font: `500 13px/1 ${FONT}`,
                color: 'rgba(255,255,255,.8)',
                backdropFilter: 'blur(18px)',
                background: 'rgba(120,15,2,.5)',
                border: '1px solid rgba(255,80,60,.3)',
              }}
            >
              <Icon name="close" size={14} />
              <span>Stop</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full cursor-pointer whitespace-nowrap"
            style={{
              font: `500 14px/1 ${FONT}`,
              color: 'rgba(255,255,255,.92)',
              backdropFilter: 'blur(18px)',
              background: 'rgba(120,15,2,.5)',
              border: '1px solid rgba(255,120,60,.28)',
            }}
          >
            <Icon name="close" size={16} />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* messages area */}
      <div
        ref={scroller}
        className="hp-scroll flex-1 overflow-y-auto"
        style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '16px 20px 12px' }}
      >
        {/* opening message (only shown when no restored messages) */}
        {msgs.length === 0 && (
          <div
            style={{ display: 'flex', gap: 9, alignItems: 'flex-start', alignSelf: 'flex-start', maxWidth: '90%' }}
          >
            <Avatar size={22} style={{ marginTop: 4 }} />
            <ChatBubble from="agent">{opening}</ChatBubble>
          </div>
        )}

        {/* initial chips (only shown when no restored messages) */}
        <AnimatePresence>
          {chipRow.length > 0 && msgs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingLeft: 32, marginTop: 2 }}
            >
              {chipRow.map((c, i) => (
                <motion.span
                  key={c}
                  onClick={() => handleSend(c)}
                  className="cursor-pointer whitespace-nowrap"
                  style={{
                    padding: '8px 14px',
                    borderRadius: 999,
                    font: `500 13px/1 ${FONT}`,
                    color: 'rgba(255,255,255,.92)',
                    background: 'rgba(255,255,255,.07)',
                    border: '1px solid rgba(255,140,60,.28)',
                    backdropFilter: 'blur(18px)',
                  }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, ease: EASE, delay: 0.3 + i * 0.09 }}
                >
                  {c}
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* chat messages */}
        <AnimatePresence initial={false}>
          {msgs.map((m, i) =>
            m.from === 'user' ? (
              <ChatBubble key={i} from="user">
                {m.text}
              </ChatBubble>
            ) : (
              <div
                key={i}
                style={{ display: 'flex', gap: 9, alignItems: 'flex-start', alignSelf: 'flex-start', maxWidth: '90%' }}
              >
                <Avatar size={22} style={{ marginTop: 4 }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <ChatBubble from="agent">
                    {renderAgentText(m.text, m.deeperLayer, m.closingHook)}
                  </ChatBubble>

                  {(m.blocks || []).map((b, j) => (
                    <ContentBlock key={`block-${j}`} block={b} />
                  ))}

                  {(m.followups?.length ?? 0) > 0 && (
                    <div
                      style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}
                    >
                      {m.followups!.map((q, j) => (
                        <span
                          key={j}
                          onClick={() => handleSend(q)}
                          className="cursor-pointer"
                          style={{
                            padding: '6px 12px',
                            borderRadius: 999,
                            font: `400 12px ${FONT}`,
                            color: '#ffb643',
                            border: '1px solid rgba(255,140,60,.3)',
                          }}
                        >
                          {q}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          )}
        </AnimatePresence>

        {/* streaming message */}
        {showStreaming && streamingText && (
          <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start', alignSelf: 'flex-start', maxWidth: '90%' }}>
            <Avatar size={22} style={{ marginTop: 4 }} />
            <ChatBubble from="agent">
              <span style={{ whiteSpace: 'pre-wrap' }}>{streamingText}</span>
              <span className="inline-block w-1.5 h-4 ml-0.5 align-middle" style={{ background: '#ffb643', animation: 'blink 1s step-end infinite' }} />
            </ChatBubble>
          </div>
        )}

        {/* typing indicator (shown when busy but no streaming text yet) */}
        {busy && !streamingText && (
          <div style={{ display: 'flex', gap: 9, alignSelf: 'flex-start' }}>
            <Avatar size={22} />
            <TypingIndicator />
          </div>
        )}
      </div>

      {/* input area or paywall */}
      {paywall ? (
        <div
          className="flex-shrink-0"
          style={{
            margin: '0 18px calc(env(safe-area-inset-bottom) + 20px)',
            padding: 18,
            borderRadius: 20,
            background: 'rgba(20,4,2,.6)',
            border: '1px solid rgba(255,140,60,.3)',
            backdropFilter: 'blur(18px)',
          }}
        >
          <div style={{ font: `600 17px ${FONT}`, color: '#fff' }}>Need credits to continue</div>
          <div
            style={{
              font: `400 14px ${FONT}`,
              color: 'rgba(255,255,255,.62)',
              margin: '6px 0 14px',
            }}
          >
            Each chat inference costs 1 credit. Get more credits to keep asking.
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('hp-open-razorpay'))}
            className="w-full cursor-pointer"
            style={{
              height: 50,
              borderRadius: 999,
              border: 'none',
              font: `600 16px ${FONT}`,
              color: '#2a0d00',
              background: GRAD_ACCENT,
              boxShadow: GLOW_ACTIVE,
            }}
          >
            Buy credits
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex-shrink-0"
          style={{ padding: '4px 18px calc(env(safe-area-inset-bottom) + 22px)' }}
        >
          <div
            className="flex items-center gap-3"
            style={{
              height: 56,
              padding: '0 8px 0 16px',
              borderRadius: 999,
              background: 'rgba(20,4,2,.5)',
              backdropFilter: 'blur(18px)',
              border: '1px solid rgba(255,255,255,.08)',
            }}
          >
            <Icon name="paperclip" size={20} color="rgba(255,255,255,.5)" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your pandit anything"
              className="flex-1 bg-transparent border-none outline-none text-white"
              style={{ font: `400 16px ${FONT}` }}
            />
            <MicButton
              size={40}
              icon={input.trim() ? 'send' : 'mic'}
              onClick={() => handleSend(input.trim())}
              style={{
                background: input.trim() ? GRAD_ACCENT : 'transparent',
                boxShadow: input.trim() ? GLOW_ACTIVE : 'none',
                color: input.trim() ? '#fff' : 'rgba(255,255,255,.85)',
              }}
            />
          </div>
        </form>
      )}
    </motion.div>
  );
}
