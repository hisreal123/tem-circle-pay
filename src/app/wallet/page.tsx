'use client';

import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/Card';
import { Wallet } from '@/components/Wallet';

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <div className="bg-dark-900 border-b border-primary-500 border-opacity-20">
        <div className="container-custom py-8">
          <h1 className="text-4xl font-bold text-white mb-2">Crypto Wallet</h1>
          <p className="text-gray-400">
            Securely manage and transact your crypto assets
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Wallet */}
          <div className="lg:col-span-2">
            <Wallet />
          </div>

          {/* Sidebar Info */}
          <div className="space-y-4">
            {/* Security Info */}
            <Card variant="default">
              <CardHeader>
                <h3 className="text-lg font-semibold text-white">Security</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-500 bg-opacity-20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">2FA Enabled</p>
                    <p className="text-xs text-gray-400">Your account is protected</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-500 bg-opacity-20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Verified Address</p>
                    <p className="text-xs text-gray-400">Solana verified</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-500 bg-opacity-20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Cold Storage</p>
                    <p className="text-xs text-gray-400">Keys encrypted locally</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card variant="glass">
              <CardHeader>
                <h3 className="text-lg font-semibold text-white">Tips & Tricks</h3>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-gray-300">
                  • Always verify addresses before sending
                </p>
                <p className="text-gray-300">
                  • Use QR codes for safer transfers
                </p>
                <p className="text-gray-300">
                  • Keep your seed phrase secure offline
                </p>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card variant="default">
              <CardHeader>
                <h3 className="text-lg font-semibold text-white">Statistics</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs text-gray-400 uppercase mb-1">Transactions</p>
                  <p className="text-2xl font-bold text-primary-400">1,240</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase mb-1">Total Volume</p>
                  <p className="text-2xl font-bold text-primary-400">$125,430</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase mb-1">Member Since</p>
                  <p className="text-lg font-semibold text-white">March 2024</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
