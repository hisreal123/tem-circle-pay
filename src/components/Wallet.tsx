import React, { useState } from 'react';
import { Card, CardContent } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';
import { Input } from './Input';

interface WalletAsset {
  symbol: string;
  name: string;
  balance: number;
  price: number;
  change24h: number;
  icon?: string;
}

interface WalletProps {
  address?: string;
  assets?: WalletAsset[];
  onSend?: (recipient: string, amount: number, asset: string) => void;
  onReceive?: () => void;
}

export const Wallet: React.FC<WalletProps> = ({
  address = '9eoG...KpmX',
  assets = [
    { symbol: 'SOL', name: 'Solana', balance: 2.5, price: 143.2, change24h: 2.5 },
    { symbol: 'USDC', name: 'USD Coin', balance: 1000.0, price: 1.0, change24h: 0.0 },
    { symbol: 'CPay', name: 'CirclePay', balance: 500.0, price: 0.85, change24h: 8.2 },
  ],
  onSend,
  onReceive,
}) => {
  const [activeTab, setActiveTab] = useState<'assets' | 'send' | 'receive'>('assets');
  const [sendData, setSendData] = useState({ recipient: '', amount: '', asset: 'SOL' });
  // const [receiveQR, setReceiveQR] = useState(false);

  const totalValue = assets.reduce((sum, asset) => sum + (asset.balance * asset.price), 0);

  return (
    <div className="space-y-6">
      {/* Wallet Summary Card */}
      <Card variant="gradient" glow>
        <CardContent className="py-8">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-300 text-sm mb-2">Total Balance</p>
                <h2 className="text-4xl font-bold text-white">
                  ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </h2>
              </div>
              <Badge variant="success">+{assets[2].change24h.toFixed(1)}%</Badge>
            </div>
            
            <div className="text-sm text-gray-400">
              Wallet Address: <code className="text-primary-400 font-mono">{address}</code>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Button
                variant="secondary"
                size="md"
                onClick={onReceive}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Receive
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setActiveTab('send')}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-primary-500 border-opacity-20">
        {['assets', 'send', 'receive'].map((tab) => (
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
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'assets' && (
        <div className="space-y-3">
          {assets.map((asset) => (
            <Card key={asset.symbol} hoverable>
              <CardContent className="flex items-center justify-between py-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-400">{asset.symbol[0]}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{asset.symbol}</h4>
                    <p className="text-sm text-gray-400">{asset.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">{asset.balance} {asset.symbol}</p>
                  <p className="text-sm text-gray-400">
                    ${(asset.balance * asset.price).toFixed(2)}
                  </p>
                  <Badge variant={asset.change24h >= 0 ? 'success' : 'danger'} size="sm">
                    {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(1)}%
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'send' && (
        <Card>
          <CardContent className="py-6 space-y-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Asset to Send
                </label>
                <select
                  value={sendData.asset}
                  onChange={(e) => setSendData({ ...sendData, asset: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg bg-dark-700 bg-opacity-50 border-2 border-primary-500 border-opacity-30 text-white focus:border-primary-500"
                >
                  {assets.map((asset) => (
                    <option key={asset.symbol} value={asset.symbol}>
                      {asset.symbol} - {asset.balance} available
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Recipient Address"
                placeholder="Enter Solana wallet address"
                value={sendData.recipient}
                onChange={(e) => setSendData({ ...sendData, recipient: e.target.value })}
              />

              <Input
                label="Amount"
                type="number"
                placeholder="0.00"
                value={sendData.amount}
                onChange={(e) => setSendData({ ...sendData, amount: e.target.value })}
              />

              <div className="bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-30 rounded-lg p-4">
                <p className="text-sm text-gray-300">
                  <span className="font-medium">Estimated Fee:</span>{' '}
                  <span className="text-primary-400">0.00025 SOL</span>
                </p>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  if (sendData.recipient && sendData.amount) {
                    onSend?.(sendData.recipient, parseFloat(sendData.amount), sendData.asset);
                    setSendData({ recipient: '', amount: '', asset: 'SOL' });
                  }
                }}
              >
                Send {sendData.asset}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'receive' && (
        <Card>
          <CardContent className="py-6 space-y-6 text-center">
            <div>
              <p className="text-gray-400 mb-4">Share your wallet address to receive crypto</p>
              <div className="bg-white p-4 rounded-lg inline-block mb-4">
                <div className="w-48 h-48 bg-gray-200 flex items-center justify-center rounded">
                  <svg className="w-32 h-32 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4z" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-gray-400 font-mono break-all">
                {address}
              </p>
              <Button
                variant="secondary"
                size="md"
                className="mt-4"
                onClick={() => navigator.clipboard.writeText(address)}
              >
                Copy Address
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
