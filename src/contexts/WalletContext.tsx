'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Connection, PublicKey, Transaction } from '@solana/web3.js';

export interface WalletContextType {
  publicKey: PublicKey | null;
  connected: boolean;
  balance: number;
  tokens: any[];
  connecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  refreshBalance: () => Promise<void>;
  sendToken: (destination: string, amount: number, mint?: string) => Promise<string>;
  signAndSendTransaction: (transaction: Transaction) => Promise<string>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [publicKey, setPublicKey] = useState<PublicKey | null>(null);
  const [balance, setBalance] = useState(0);
  const [tokens, setTokens] = useState([]);
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);

  // Initialize Solana connection (devnet)
  const connection = new Connection('https://api.devnet.solana.com', 'confirmed');

  const connect = useCallback(async () => {
    setConnecting(true);
    try {
      if ((window as any).solana) {
        const response = await (window as any).solana.connect();
        const pubKey = new PublicKey(response.publicKey);
        setPublicKey(pubKey);
        setConnected(true);
        
        // Refresh balance after connecting
        const accountInfo = await connection.getBalance(pubKey);
        setBalance(accountInfo / 1e9); // Convert lamports to SOL
      } else {
        throw new Error('Phantom wallet not found');
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setPublicKey(null);
    setConnected(false);
    setBalance(0);
    setTokens([]);
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!publicKey) return;
    try {
      const accountInfo = await connection.getBalance(publicKey);
      setBalance(accountInfo / 1e9);
    } catch (error) {
      console.error('Failed to refresh balance:', error);
    }
  }, [publicKey]);

  const sendToken = useCallback(
    async (destination: string, amount: number, mint?: string): Promise<string> => {
      if (!publicKey) throw new Error('Wallet not connected');
      // This will be implemented with actual transaction logic
      void destination;
      void amount;
      void mint;
      return 'tx_hash_placeholder';
    },
    [publicKey]
  );

  const signAndSendTransaction = useCallback(
    async (transaction: Transaction): Promise<string> => {
      if (!publicKey) throw new Error('Wallet not connected');
      if (!(window as any).solana) throw new Error('Phantom wallet not found');

      const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;

      const { signature } = await (window as any).solana.signAndSendTransaction(transaction);
      await connection.confirmTransaction({ blockhash, lastValidBlockHeight, signature });
      return signature;
    },
    [publicKey]
  );

  return (
    <WalletContext.Provider
      value={{
        publicKey,
        connected,
        balance,
        tokens,
        connecting,
        connect,
        disconnect,
        refreshBalance,
        sendToken,
        signAndSendTransaction,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
