'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { getSocket } from '@/lib/socket';
import type { ChatMessage, Persona } from '@/lib/types';
import type { ContentBlockData } from '@/lib/api';

interface UseSocketChatOptions {
  chartData: Record<string, unknown>;
  persona?: Persona;
  pastConversationsSummary?: string;
  sessionId?: string;
}

export interface ChatDoneData {
  text: string;
  blocks?: ContentBlockData[];
  followups?: string[];
  deeperLayer?: string;
  closingHook?: string;
}

export function useSocketChat(options: UseSocketChatOptions) {
  const [streamingText, setStreamingText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const currentTextRef = useRef('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const socket = getSocket();

    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    if (socket.connected) setIsConnected(true);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
    };
  }, []);

  const sendMessage = useCallback(
    (
      messages: ChatMessage[],
      onComplete?: (data: ChatDoneData) => void,
      onError?: (msg: string) => void
    ) => {
      const socket = getSocket();

      if (!socket.connected) {
        setError('Not connected to server');
        onError?.('Not connected to server');
        return;
      }

      setStreamingText('');
      currentTextRef.current = '';
      setIsStreaming(true);
      setError(null);

      socket.emit('chat:message', {
        chartData: options.chartData,
        messages,
        persona: options.persona,
        pastConversationsSummary: options.pastConversationsSummary,
        sessionId: options.sessionId,
      });

      socket.on('chat:token', ({ token }: { token: string }) => {
        currentTextRef.current += token;

        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          setStreamingText(currentTextRef.current);
        }, 16);
      });

      socket.once(
        'chat:done',
        (response?: Record<string, unknown>) => {
          setIsStreaming(false);
          const finalText = currentTextRef.current;
          setStreamingText(finalText);
          socket.off('chat:token');

          onComplete?.({
            text: finalText,
            blocks: response?.content_blocks as ContentBlockData[] | undefined,
            followups: response?.follow_up_questions as string[] | undefined,
            deeperLayer: response?.deeper_layer as string | undefined,
            closingHook: response?.closing_hook as string | undefined,
          });
        }
      );

      socket.once('chat:error', ({ message }: { message: string }) => {
        setIsStreaming(false);
        setError(message);
        socket.off('chat:token');
        onError?.(message);
      });
    },
    [options.chartData, options.persona, options.pastConversationsSummary, options.sessionId]
  );

  const cancelStream = useCallback(() => {
    const socket = getSocket();
    socket.off('chat:token');
    socket.off('chat:done');
    socket.off('chat:error');
    setIsStreaming(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  return {
    streamingText,
    isStreaming,
    error,
    isConnected,
    sendMessage,
    cancelStream,
  };
}
