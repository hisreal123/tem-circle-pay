'use client';

import React from 'react';
import { Card, CardContent, CardHeader, Button, Badge } from '@/components';
import { Wallet } from '@/components/Wallet';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header Section */}
      <div className="bg-dark-900 border-b border-primary-500 border-opacity-20">
        <div className="container-custom py-8">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome to CirclePay</h1>
          <p className="text-gray-400">
            Secure crypto wallet & decentralized savings protocol
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom py-8">
        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card variant="gradient" glow>
            <CardContent className="py-6">
              <p className="text-gray-300 text-sm mb-2">Total Balance</p>
              <h3 className="text-3xl font-bold text-white">$5,234.56</h3>
              <Badge variant="success" className="mt-2">↑ 12.5%</Badge>
            </CardContent>
          </Card>

          <Card variant="default">
            <CardContent className="py-6">
              <p className="text-gray-300 text-sm mb-2">Circles Joined</p>
              <h3 className="text-3xl font-bold text-primary-400">3</h3>
              <p className="text-xs text-gray-400 mt-2">Active cycles</p>
            </CardContent>
          </Card>

          <Card variant="default">
            <CardContent className="py-6">
              <p className="text-gray-300 text-sm mb-2">Vaults</p>
              <h3 className="text-3xl font-bold text-accent-mint">2</h3>
              <p className="text-xs text-gray-400 mt-2">Locked funds</p>
            </CardContent>
          </Card>

          <Card variant="default">
            <CardContent className="py-6">
              <p className="text-gray-300 text-sm mb-2">Est. Yield</p>
              <h3 className="text-3xl font-bold text-accent-success">$347.89</h3>
              <p className="text-xs text-gray-400 mt-2">Annual APY</p>
            </CardContent>
          </Card>
        </div>

        {/* Wallet Component */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Your Wallet</h2>
          <Wallet />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card hoverable>
            <CardContent className="py-6 text-center">
              <div className="w-12 h-12 bg-primary-500 bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Join AJO Circle</h3>
              <p className="text-sm text-gray-400 mb-4">Participate in rotational savings</p>
              <Button variant="secondary" size="sm" fullWidth>
                Explore Circles
              </Button>
            </CardContent>
          </Card>

          <Card hoverable>
            <CardContent className="py-6 text-center">
              <div className="w-12 h-12 bg-primary-500 bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Create Vault</h3>
              <p className="text-sm text-gray-400 mb-4">Lock funds for guaranteed yield</p>
              <Button variant="secondary" size="sm" fullWidth>
                Start Saving
              </Button>
            </CardContent>
          </Card>

          <Card hoverable>
            <CardContent className="py-6 text-center">
              <div className="w-12 h-12 bg-primary-500 bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">CircleBoost</h3>
              <p className="text-sm text-gray-400 mb-4">Support community projects</p>
              <Button variant="secondary" size="sm" fullWidth>
                Browse Campaigns
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">Recent Activity</h2>
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Last 5 Transactions</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { type: 'sent', amount: 250, recipient: '7xkL...QwYZ', date: '2 hours ago', status: 'success' },
                { type: 'received', amount: 500, recipient: '4mNb...RsTu', date: '5 hours ago', status: 'success' },
                { type: 'vault', amount: 1000, recipient: 'Vault #2', date: '1 day ago', status: 'success' },
                { type: 'circle', amount: 100, recipient: 'Community Fund', date: '2 days ago', status: 'pending' },
                { type: 'received', amount: 150, recipient: '9eoG...KpmX', date: '3 days ago', status: 'success' },
              ].map((tx, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-primary-500 border-opacity-10 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      tx.type === 'sent' ? 'bg-red-500 bg-opacity-20' : 'bg-primary-500 bg-opacity-20'
                    }`}>
                      <svg className={`w-5 h-5 ${tx.type === 'sent' ? 'text-red-400' : 'text-primary-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tx.type === 'sent' ? "M12 19l9 2-9-18-9 18 9-2zm0 0v-8" : "M12 4v16m8-8H4"} />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white capitalize">{tx.type} {tx.amount > 200 ? 'Large' : ''}</p>
                      <p className="text-xs text-gray-400">{tx.recipient}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${tx.type === 'sent' ? 'text-red-400' : 'text-primary-400'}`}>
                      {tx.type === 'sent' ? '-' : '+'} ${tx.amount}
                    </p>
                    <Badge variant={tx.status === 'success' ? 'success' : 'warning'} size="sm">
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
