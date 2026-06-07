'use client';

import React from 'react';
import { Button } from '@/components/Button';
import { Card, CardContent } from '@/components/Card';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-green opacity-5 blur-3xl"></div>
        <div className="container-custom py-24 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 gradient-text">
              Decentralized Savings & Trust Protocol
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              CirclePay enables secure rotational savings, time-locked vaults, and community-powered crowdfunding on Solana
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/dashboard">
                <Button variant="primary" size="lg">
                  Launch App
                </Button>
              </Link>
              <Button variant="secondary" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container-custom py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Crypto Wallet',
              description: 'Secure send, receive, and manage crypto assets',
              icon: '🏦',
            },
            {
              title: 'AJO Circles',
              description: 'Participate in rotational savings with your community',
              icon: '👥',
            },
            {
              title: 'Personal Vault',
              description: 'Lock funds for time-based guaranteed yields',
              icon: '🔒',
            },
            {
              title: 'CircleBoost',
              description: 'Fund community projects with milestone-based funding',
              icon: '🚀',
            },
          ].map((feature, idx) => (
            <Card key={idx} hoverable variant="default">
              <CardContent className="py-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: 'Active Users', value: '50K+' },
            { label: 'Total Volume', value: '$2.5M' },
            { label: 'Circles Created', value: '1,230' },
            { label: 'Average APY', value: '4.8%' },
          ].map((stat, idx) => (
            <Card key={idx} variant="glass">
              <CardContent className="py-8 text-center">
                <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                <h3 className="text-4xl font-bold text-primary-400">{stat.value}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="container-custom py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              num: '01',
              title: 'Connect Wallet',
              desc: 'Link your Solana wallet securely',
            },
            {
              num: '02',
              title: 'Fund Account',
              desc: 'Deposit crypto to get started',
            },
            {
              num: '03',
              title: 'Choose Feature',
              desc: 'Select circles, vault, or campaigns',
            },
            {
              num: '04',
              title: 'Earn Rewards',
              desc: 'Receive yields and participate in cycles',
            },
          ].map((step, idx) => (
            <div key={idx} className="relative">
              <Card variant="default">
                <CardContent className="py-8">
                  <div className="text-4xl font-bold text-primary-400 mb-4">{step.num}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                </CardContent>
              </Card>
              {idx < 3 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-6 h-0.5 bg-gradient-green"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container-custom py-16 mb-16">
        <Card variant="gradient" glow>
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of users who are already using CirclePay to save securely and build community wealth
            </p>
            <Link href="/dashboard">
              <Button variant="primary" size="lg">
                Launch App Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
