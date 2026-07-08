'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getChatHistory, deleteChat } from '@/lib/api/chat';
import { ArrowLeft, Trash2, MessageSquare, ChevronRight } from 'lucide-react';
import type { Chat, Persona } from '@/lib/types';

const FONT = 'var(--font-hanken), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export default function ChatHistoryPage() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['chat-history', page],
    queryFn: () => getChatHistory({ page, limit: 20 }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteChat,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat-history'] });
      toast.success('Chat deleted');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const restoreChat = (chat: Chat) => {
    const messages = chat.messages.map((m) => ({
      from: (m.role === 'user' ? 'user' : 'agent') as 'user' | 'agent',
      text: m.content,
    }));
    try {
      sessionStorage.setItem('restoreChat', JSON.stringify({ title: chat.title, messages }));
    } catch {
      /* noop */
    }
    router.push('/');
  };

  return (
    <div style={{ padding: 24, maxWidth: 500, margin: '0 auto', color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <Link href="/" style={{ color: 'rgba(255,255,255,.6)', display: 'flex' }}>
          <ArrowLeft size={22} />
        </Link>
        <h1 style={{ font: `600 20px ${FONT}`, margin: 0 }}>Chat History</h1>
      </div>

      {isLoading ? (
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,.4)', padding: 40 }}>Loading...</p>
      ) : !data?.chats?.length ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,.35)' }}>
          <MessageSquare size={40} style={{ margin: '0 auto 12', opacity: 0.3 }} />
          <p style={{ font: `400 14px ${FONT}` }}>No chat history yet</p>
          <Link
            href="/"
            style={{
              color: '#ffb643',
              font: `500 13px ${FONT}`,
              textDecoration: 'none',
            }}
          >
            Start a new chat
          </Link>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {data.chats.map((chat: Chat) => (
              <div
                key={chat._id}
                onClick={() => restoreChat(chat)}
                className="cursor-pointer"
                style={{
                  padding: 16,
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,.08)',
                  background: 'rgba(255,255,255,.03)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.06)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.03)')}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'rgba(255,182,67,.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MessageSquare size={18} color="#ffb643" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ font: `500 14px ${FONT}`, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {chat.title || 'Untitled Chat'}
                  </div>
                  <div style={{ font: `400 12px ${FONT}`, color: 'rgba(255,255,255,.35)', marginTop: 2 }}>
                    {chat.persona} · {new Date(chat.updatedAt).toLocaleDateString()} · {chat.messages.length} messages
                  </div>
                </div>
                <ChevronRight size={16} color="rgba(255,255,255,.2)" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteMutation.mutate({ chatId: chat._id });
                  }}
                  className="cursor-pointer"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,.3)',
                    padding: 6,
                    flexShrink: 0,
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {data.hasMore && (
            <button
              onClick={() => setPage((p) => p + 1)}
              className="cursor-pointer"
              style={{
                width: '100%',
                padding: 14,
                marginTop: 16,
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,.1)',
                background: 'rgba(255,255,255,.04)',
                color: 'rgba(255,255,255,.6)',
                font: `500 13px ${FONT}`,
              }}
            >
              Load more
            </button>
          )}
        </>
      )}
    </div>
  );
}
