export type VaultType = "standard" | "hard_lock";
export type ActiveVaultStatus = "active" | "cooling_off";

export interface CoolingOffInfo {
  executesIn: string;
  penaltyNgn: number;
  message: string;
}

export interface ActiveVault {
  id: string;
  name: string;
  type: VaultType;
  status: ActiveVaultStatus;
  balanceNgn: number;
  yieldNgn: number;
  maturityDate: string;
  progressPercent: number;
  daysRemaining?: number;
  statusLabel?: string;
  coolingOff?: CoolingOffInfo;
  canEarlyUnlock: boolean;
  hardLockMessage?: string;
}

export interface CompletedVault {
  id: string;
  name: string;
  type: VaultType;
  principalNgn: number;
  yieldNgn: number;
  payoutNgn: number;
  settledDate: string;
  trustPointsEarned: number;
}

export interface VaultTypeInfo {
  id: string;
  title: string;
  description: string;
  variant: VaultType;
  dismissible?: boolean;
}

export interface VaultsPageData {
  typeInfo: VaultTypeInfo[];
  activeVaults: ActiveVault[];
  completedVaults: CompletedVault[];
}

export interface VaultDetail {
  id: string;
  name: string;
  type: VaultType;
  status: ActiveVaultStatus | "settled";
  balanceNgn: number;
  yieldNgn: number;
  maturityDate: string;
  progressPercent: number;
  daysRemaining?: number;
  statusLabel?: string;
  coolingOff?: CoolingOffInfo;
  canEarlyUnlock: boolean;
  hardLockMessage?: string;
  description: string;
  apyPercent: number;
  createdDate: string;
  targetAmountNgn?: number;
  settledDate?: string;
  payoutNgn?: number;
  principalNgn?: number;
  trustPointsEarned?: number;
}
