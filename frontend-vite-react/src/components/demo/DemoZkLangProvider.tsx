import React, { useState, useCallback } from 'react';
import { ZkLangContext, type ZkLangContextType } from '../../modules/midnight/zklang-sdk/contexts/ZkLangProvider';
import type { ZkLangDerivedState } from '../../modules/midnight/zklang-sdk/api/common-types';


const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Provides a simulated ZkLang context
 * without requiring a real Midnight wallet or deployed contract.
 */
export const DemoZkLangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [contract, setContract] = useState<any>(undefined);
  const [contractState, setContractState] = useState<ZkLangDerivedState | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const joinContract = useCallback(async (address: string) => {
    if (!address.trim()) {
      setError('Please enter a contract address.');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      // Simulate network delay
      await sleep(1500);
      // Create a mock contract object
      setContract({ address: address.trim(), demo: true });
      setContractState({
        verifiedCount: BigInt(42),
        requiredLevel: BigInt(3),
      });
    } catch (e: any) {
      setError(e.message || 'Failed to join contract');
    } finally {
      setLoading(false);
    }
  }, []);

  const proveFluency = useCallback(async (_level: number) => {
    if (!contract) {
      setError('Cannot verify: contract is not connected.');
      return;
    }
    try {
      setLoading(true);
      setError(null);

      // Phase 1: "Generating proof"
      await sleep(2000);
      
      // Phase 2: "Balancing transaction"
      await sleep(1000);
      
      // Phase 3: "Submitting"
      await sleep(800);

      // Update mock state
      setContractState(prev => prev ? {
        ...prev,
        verifiedCount: prev.verifiedCount + 1n,
      } : prev);
    } catch (e: any) {
      setError(e.message || 'Proof failed');
      throw e;
    } finally {
      setLoading(false);
    }
  }, [contract]);

  const value: ZkLangContextType = {
    contract,
    contractState,
    loading,
    error,
    joinContract,
    proveFluency,
  };

  return (
    <ZkLangContext.Provider value={value}>
      {children}
    </ZkLangContext.Provider>
  );
};
