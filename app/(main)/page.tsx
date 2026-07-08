'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PhoneFrame, StatusBar } from '@/components/primitives';
import { SplashScreen } from '@/screens/splash-screen';
import { OnboardingScreen } from '@/screens/onboarding-screen';
import { ReadingScreen } from '@/screens/reading-screen';
import { ChatScreen } from '@/screens/chat-screen';
import { geocode, calculateChart } from '@/lib/api';
import type { ChartResponse } from '@/lib/api';

type Screen = 'splash' | 'onboarding' | 'reading' | 'chat';

interface Profile {
  name: string;
  dob: string;
  time: string;
  place: string;
}

interface RestoredChat {
  title: string;
  messages: { from: 'user' | 'agent'; text: string }[];
}

export default function HumaraPanditApp() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [chart, setChart] = useState<ChartResponse | null>(null);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [restoredChat, setRestoredChat] = useState<RestoredChat | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ref = new URLSearchParams(window.location.search).get('ref');
    if (ref) {
      try {
        sessionStorage.setItem('referral_code', ref);
      } catch {
        /* noop */
      }
    }

    try {
      const raw = sessionStorage.getItem('restoreChat');
      if (raw) {
        const parsed: RestoredChat = JSON.parse(raw);
        setRestoredChat(parsed);
        sessionStorage.removeItem('restoreChat');
        setScreen('chat');
      }
    } catch {
      /* noop */
    }
  }, []);

  const startReading = useCallback(async (form: Profile) => {
    setProfile(form);
    setError('');
    setScreen('reading');

    const { lat, lon } = await geocode(form.place);

    let referral_code: string | null = null;
    try {
      referral_code = sessionStorage.getItem('referral_code');
    } catch {
      /* noop */
    }

    try {
      const d = await calculateChart({
        name: form.name,
        dob: form.dob,
        time: form.time,
        place: form.place,
        lat,
        lon,
        utc_offset: -(new Date().getTimezoneOffset() / 60),
        referral_code,
      });

      setChart(d);
      if (d.user_id) setUserId(d.user_id);

      setTimeout(() => setScreen('chat'), 1400);
    } catch {
      setError('Could not reach the chart engine. Check NEXT_PUBLIC_API_URL and that the backend is running.');
      setScreen('onboarding');
    }
  }, []);

  const openingText =
    chart?.opening ||
    `I've read your chart${profile ? ', ' + profile.name.split(' ')[0] : ''}. Ask me anything — career, love, the year ahead.`;

  const chips = chart?.domain_chips || ['Love life', 'Money', 'Career', 'Family', 'Health', '2026'];

  return (
    <div
      className="min-h-screen w-full grid place-items-center font-hanken"
      style={{
        background: 'radial-gradient(120% 100% at 50% 120%, #c11802 0%, #3a0805 30%, #000 68%)',
        padding: 12,
      }}
    >
      <PhoneFrame>
        <StatusBar />

        <div className="relative flex-1">
          <AnimatePresence mode="wait">
            {screen === 'splash' && (
              <SplashScreen key="splash" onBegin={() => setScreen('onboarding')} />
            )}
            {screen === 'onboarding' && (
              <OnboardingScreen key="onboarding" onSubmit={startReading} error={error} />
            )}
            {screen === 'reading' && (
              <ReadingScreen key="reading" name={profile?.name} />
            )}
            {screen === 'chat' && (
              <ChatScreen
                key="chat"
                opening={openingText}
                chips={chips}
                chart={chart}
                userId={userId}
                onClose={() => setScreen('splash')}
                initialMessages={restoredChat?.messages}
              />
            )}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}
