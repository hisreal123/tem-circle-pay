'use client';

import './globals.css';
import { ReactNode } from 'react';
import { WalletProvider } from '@/contexts/WalletContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="CirclePay - Secure Crypto Wallet & DeFi Testing Platform" />
        <title>CirclePay | Web3 Wallet & Contract Testing</title>
      </head>
      <body className="bg-dark-950 text-white">
        <WalletProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </WalletProvider>
      </body>
    </html>
  );
}
