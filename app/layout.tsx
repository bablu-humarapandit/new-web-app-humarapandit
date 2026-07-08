import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { ReduxProvider } from "@/lib/store/provider";
import { QueryProvider } from "@/lib/query-provider";
import { AuthInit } from "@/components/auth-init";
import { RazorpayProvider } from "@/components/razorpay-provider";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Humara Pandit",
  description: "Your personal astrologer — Vedic astrology powered by AI",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hanken.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col m-0 p-0">
        <ReduxProvider>
          <QueryProvider>
            <AuthInit />
            <RazorpayProvider />
            {children}
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  background: '#1a0503',
                  color: '#fff',
                  border: '1px solid rgba(255,140,60,.3)',
                  borderRadius: 12,
                  font: '500 14px var(--font-hanken)',
                },
              }}
            />
          </QueryProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
