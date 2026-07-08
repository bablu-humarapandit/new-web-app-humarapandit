'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { listenForRazorpayEvent } from '@/lib/razorpay';

export function RazorpayProvider() {
  const router = useRouter();

  useEffect(() => {
    return listenForRazorpayEvent((detail) => {
      if (detail.packageId) {
        router.push(`/payment/packages?selected=${detail.packageId}`);
      } else {
        router.push('/payment/packages');
      }
    });
  }, [router]);

  return null;
}
