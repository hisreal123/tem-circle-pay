'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useWallet } from '@/contexts/WalletContext';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 5h4" />
      </svg>
    ),
  },
  {
    label: 'Wallet',
    href: '/wallet',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: 'AJO Circles',
    href: '/ajo-circles',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zM5 20h16a1 1 0 001-1V9a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1z" />
      </svg>
    ),
  },
  {
    label: 'Personal Vault',
    href: '/vault',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    label: 'CircleBoost',
    href: '/circleboost',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { connected, connect, disconnect, balance } = useWallet();

  // const truncateAddress = (addr?: string) => {
  //   if (!addr) return '';
  //   return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  // };

  return (
    <nav className="sticky top-0 z-50 bg-dark-900 border-b border-primary-500 border-opacity-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-green rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-white">₡</span>
            </div>
            <span className="hidden sm:inline text-xl font-bold gradient-text">CirclePay</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium
                    ${isActive
                      ? 'text-primary-400 bg-primary-500 bg-opacity-10'
                      : 'text-gray-400 hover:text-primary-400 hover:bg-primary-500 hover:bg-opacity-5'
                    }
                  `}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Wallet Button */}
            {connected ? (
              <div className="hidden sm:flex items-center gap-2">
                <div className="px-3 py-1.5 bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-20 rounded-lg">
                  {/* <p className="text-xs text-primary-400 font-mono">{truncateAddress(publicKey)}</p> */} {/* i purposly comment out the address */}
                  <p className="text-xs text-gray-400">{balance?.toFixed(2)} SOL</p>
                </div>
                <button
                  onClick={disconnect}
                  className="px-4 py-2 bg-danger text-white rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={connect}
                className="hidden sm:inline-block px-4 py-2 bg-gradient-green text-white rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
              >
                Connect Wallet
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-dark-800 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-primary-500 border-opacity-20 py-4 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                    ${isActive
                      ? 'text-primary-400 bg-primary-500 bg-opacity-10'
                      : 'text-gray-400 hover:text-primary-400 hover:bg-primary-500 hover:bg-opacity-5'
                    }
                  `}
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
            <div className="px-4 pt-2 space-y-2">
              {connected ? (
                <>
                  {/* <p className="px-4 py-2 text-xs text-primary-400 font-mono">{truncateAddress(publicKey)}</p> */}
                  {/* i purposly comment out the address here also */}
                  <button
                    onClick={() => {
                      disconnect();
                      setIsOpen(false);
                    }}
                    className="w-full px-4 py-2 bg-danger text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                  >
                    Disconnect
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    connect();
                    setIsOpen(false);
                  }}
                  className="w-full px-4 py-2 bg-gradient-green text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Connect Wallet
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
