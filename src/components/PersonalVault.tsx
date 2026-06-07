import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';
import { Input } from './Input';

interface Vault {
  id: string;
  name: string;
  balance: number;
  depositedAmount: number;
  lockDate: string;
  maturityDate: string;
  apy: number;
  status: 'locked' | 'unlockable' | 'mature';
  daysRemaining: number;
}

interface PersonalVaultProps {
  vaults?: Vault[];
  onDeposit?: (data: any) => void;
  onWithdraw?: (vaultId: string) => void;
}

export const PersonalVault: React.FC<PersonalVaultProps> = ({
  vaults = [
    {
      id: '1',
      name: 'Emergency Fund',
      balance: 500,
      depositedAmount: 450,
      lockDate: '2024-01-15',
      maturityDate: '2024-12-31',
      apy: 4.5,
      status: 'locked',
      daysRemaining: 180,
    },
    {
      id: '2',
      name: 'Vacation 2025',
      balance: 2000,
      depositedAmount: 1850,
      lockDate: '2024-02-01',
      maturityDate: '2024-11-30',
      apy: 5.2,
      status: 'unlockable',
      daysRemaining: 15,
    },
  ],
  onDeposit,
  onWithdraw,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'create'>('overview');
  const [depositData, setDepositData] = useState({
    name: '',
    amount: '',
    lockDuration: '',
  });

  const totalLocked = vaults.reduce((sum, v) => sum + v.balance, 0);
  const totalYield = vaults.reduce((sum, v) => sum + (v.balance * v.apy / 100), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Personal Vault</h1>
          <p className="text-gray-400">Time-locked savings with guaranteed returns</p>
        </div>
        <Button variant="primary" onClick={() => setActiveTab('create')}>
          Create Vault
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card variant="gradient" glow>
          <CardContent className="py-6">
            <p className="text-gray-300 text-sm mb-2">Total Locked</p>
            <h3 className="text-2xl font-bold text-white">${totalLocked.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
            <p className="text-xs text-primary-400 mt-2">{vaults.length} active vaults</p>
          </CardContent>
        </Card>

        <Card variant="default">
          <CardContent className="py-6">
            <p className="text-gray-300 text-sm mb-2">Est. Annual Yield</p>
            <h3 className="text-2xl font-bold text-primary-400">${totalYield.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
            <p className="text-xs text-gray-400 mt-2">Compound gains</p>
          </CardContent>
        </Card>

        <Card variant="default">
          <CardContent className="py-6">
            <p className="text-gray-300 text-sm mb-2">Maturity Coming</p>
            <h3 className="text-2xl font-bold text-accent-mint">
              {vaults.filter(v => v.daysRemaining < 30).length}
            </h3>
            <p className="text-xs text-gray-400 mt-2">Within 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-primary-500 border-opacity-20">
        {['overview', 'create'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`
              px-4 py-3 font-medium text-sm capitalize
              border-b-2 transition-colors
              ${activeTab === tab
                ? 'border-primary-500 text-primary-400'
                : 'border-transparent text-gray-400 hover:text-gray-300'
              }
            `}
          >
            {tab === 'overview' && 'Active Vaults'}
            {tab === 'create' && 'Create New'}
          </button>
        ))}
      </div>

      {/* Vaults Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {vaults.map((vault) => (
            <Card key={vault.id} hoverable>
              <CardContent className="py-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{vault.name}</h3>
                    <p className="text-sm text-gray-400">
                      Matures: {new Date(vault.maturityDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    variant={
                      vault.status === 'mature'
                        ? 'success'
                        : vault.status === 'unlockable'
                        ? 'warning'
                        : 'info'
                    }
                  >
                    {vault.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Balance</p>
                    <p className="text-lg font-semibold text-primary-400">${vault.balance}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Deposited</p>
                    <p className="text-lg font-semibold text-white">${vault.depositedAmount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">APY</p>
                    <p className="text-lg font-semibold text-accent-success">{vault.apy.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Days Left</p>
                    <p className="text-lg font-semibold text-accent-mint">{vault.daysRemaining}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <p className="text-xs text-gray-400">Lock Progress</p>
                    <p className="text-xs text-gray-400">
                      {Math.max(0, 100 - Math.round((vault.daysRemaining / 365) * 100))}%
                    </p>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-green transition-all duration-300"
                      style={{
                        width: `${Math.max(0, 100 - Math.round((vault.daysRemaining / 365) * 100))}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {vault.status === 'mature' ? (
                    <>
                      <Button variant="primary" size="sm" onClick={() => onWithdraw?.(vault.id)}>
                        Withdraw Funds
                      </Button>
                      <Button variant="secondary" size="sm">
                        Extend Lock
                      </Button>
                    </>
                  ) : vault.status === 'unlockable' ? (
                    <>
                      <Button variant="secondary" size="sm" onClick={() => onWithdraw?.(vault.id)}>
                        Early Unlock (Penalty)
                      </Button>
                      <Button variant="ghost" size="sm">
                        Details
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="secondary" size="sm" disabled>
                        Locked
                      </Button>
                      <Button variant="ghost" size="sm">
                        Details
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Vault */}
      {activeTab === 'create' && (
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-white">Create New Vault</h2>
            <p className="text-gray-400 text-sm mt-1">Lock your crypto for higher yields</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Vault Name"
              placeholder="e.g., Emergency Fund"
              value={depositData.name}
              onChange={(e) => setDepositData({ ...depositData, name: e.target.value })}
            />

            <Input
              label="Deposit Amount ($)"
              type="number"
              placeholder="100.00"
              value={depositData.amount}
              onChange={(e) => setDepositData({ ...depositData, amount: e.target.value })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Lock Duration
              </label>
              <select
                value={depositData.lockDuration}
                onChange={(e) => setDepositData({ ...depositData, lockDuration: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-dark-700 bg-opacity-50 border-2 border-primary-500 border-opacity-30 text-white focus:border-primary-500"
              >
                <option value="">Select lock period</option>
                <option value="1">1 Month - 2.5% APY</option>
                <option value="3">3 Months - 3.5% APY</option>
                <option value="6">6 Months - 4.5% APY</option>
                <option value="12">1 Year - 5.2% APY</option>
              </select>
            </div>

            <div className="bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-30 rounded-lg p-4 space-y-2">
              <p className="text-sm text-gray-300">
                <span className="font-medium">Estimated Return:</span>{' '}
                <span className="text-primary-400">
                  ${(parseFloat(depositData.amount) * 0.045).toFixed(2)}
                </span>
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-medium">Total Value:</span>{' '}
                <span className="text-accent-success">
                  ${(parseFloat(depositData.amount) * 1.045).toFixed(2)}
                </span>
              </p>
            </div> 

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => {
                onDeposit?.(depositData);
                setDepositData({ name: '', amount: '', lockDuration: '' });
              }}
            >
              Create Vault
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
