import { createOrder, verifyPayment } from './api/payment';

let scriptLoaded = false;
let scriptLoading = false;
let scriptCallbacks: Array<() => void> = [];

function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (scriptLoaded) {
      resolve();
      return;
    }

    if (scriptLoading) {
      scriptCallbacks.push(resolve);
      return;
    }

    scriptLoading = true;

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      scriptLoaded = true;
      scriptLoading = false;
      resolve();
      scriptCallbacks.forEach((cb) => cb());
      scriptCallbacks = [];
    };
    script.onerror = () => {
      scriptLoading = false;
      reject(new Error('Failed to load Razorpay SDK'));
    };
    document.head.appendChild(script);
  });
}

interface RazorpayOptions {
  packageId: string;
  onSuccess?: (data: { credits: number; creditsAdded: number }) => void;
  onFailure?: (error: string) => void;
  onDismiss?: () => void;
}

export async function openRazorpayCheckout({
  packageId,
  onSuccess,
  onFailure,
  onDismiss,
}: RazorpayOptions) {
  try {
    await loadRazorpayScript();

    const res = await createOrder({ packageId });
    const { order, key } = res;

    const options = {
      key,
      amount: order.amount,
      currency: order.currency,
      name: 'Humara Pandit',
      description: 'Astrology Credits',
      order_id: order.id,
      handler: async function (response: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
      }) {
        try {
          const verifyRes = await verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          onSuccess?.({
            credits: verifyRes.credits,
            creditsAdded: verifyRes.creditsAdded,
          });
        } catch {
          onFailure?.('Payment verification failed. Contact support.');
        }
      },
      modal: {
        ondismiss: () => {
          onDismiss?.();
        },
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  } catch (err) {
    onFailure?.((err as Error).message || 'Something went wrong');
  }
}

interface RazorpayEventDetail {
  packageId?: string;
}

export function listenForRazorpayEvent(callback: (detail: RazorpayEventDetail) => void) {
  const handler = (e: CustomEvent<RazorpayEventDetail>) => {
    callback(e.detail);
  };
  window.addEventListener('hp-open-razorpay', handler as EventListener);
  return () => window.removeEventListener('hp-open-razorpay', handler as EventListener);
}
