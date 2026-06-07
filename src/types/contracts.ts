
export interface Circle {
  id: string;
  name: string;
  members: Member[];
  contributionAmount: number;
  currentRound: number;
  totalRounds: number;
  status: 'active' | 'completed' | 'pending';
}

export interface Member {
  address: string;
  name: string;
  status: 'active' | 'pending' | 'inactive';
  contributionAmount: number;
  payoutReceived: boolean;
}

export interface Vault {
  id: string;
  owner: string;
  balance: number;
  depositedAmount: number;
  lockDate: Date;
  maturityDate: Date;
  apy: number;
  status: 'locked' | 'unlockable' | 'mature';
}

export interface Campaign {
  id: string;
  title: string;
  creator: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  milestones: Milestone[];
  status: 'active' | 'completed' | 'closed';
  supporters: number;
}

export interface Milestone {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  status: 'pending' | 'approved' | 'disputed';
  evidence: string;
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'deposit' | 'withdraw' | 'contribution' | 'payout';
  amount: number;
  assetSymbol: string;
  recipient: string;
  date: Date;
  status: 'success' | 'pending' | 'failed';
  txHash: string;
}

export interface WalletAsset {
  symbol: string;
  name: string;
  balance: number;
  decimals: number;
  mint: string;
}

// Contract Constants
export const CONTRACT_ADDRESSES = {
  AJO_PROGRAM: 'AjoXKPEQVqgx4h9eKtmHvKkpJ7qkEWPhjTmqsP6JMHn8',
  TREASURY_CONTROLLER: 'TreasuryXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
  PERSONAL_VAULT: 'VaultXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
  CIRCLEBOOST: 'CircleBoostXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
};

export const USDC_MINT = 'EPjFWdd5Au17hunznKFjVKT8qmrZx9XRUoPb2n9tykW';
export const SOL_MINT = '11111111111111111111111111111111';
