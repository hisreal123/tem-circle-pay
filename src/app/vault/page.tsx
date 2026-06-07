'use client';

import React from 'react';
import { PersonalVault } from '@/components/PersonalVault';

export default function VaultPage() {
  return (
    <div className="min-h-screen bg-gradient-dark">
      <div className="container-custom py-8">
        <PersonalVault />
      </div>
    </div>
  );
}
