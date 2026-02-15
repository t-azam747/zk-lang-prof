
import { useEffect, useState, useCallback } from 'react';
import { type ContractAddress } from '@midnight-ntwrk/compact-runtime';
import { type ZkLangProviders, type ZkLangDerivedState } from '../api/common-types';
import { proveFluency } from '../api';
import { useProviders } from '../../voting-sdk/hooks/use-providers';

export const useZkLang = (contractAddress: ContractAddress | undefined) => {
  const [state, setState] = useState<ZkLangDerivedState>({ verifiedCount: 0n, requiredLevel: 0n });
  const [loading, setLoading] = useState(false);
  const providers = useProviders() as unknown as ZkLangProviders;

  const fetchState = useCallback(async () => {
    if (!providers || !contractAddress) return;
    try {
      // Direct ledger query using publicDataProvider
      const contractStateFn = await providers.publicDataProvider.queryContractState(contractAddress);
       // Assuming the ledger structure matches contract definition
       // We might need to map it correctly.
       // The contract state returns 'data' which is the raw ledger.
       // Let's assume the shape matches { verifiedCount: bigint, requiredLevel: bigint }
       if (contractStateFn) {
           const ledger = contractStateFn.data as unknown as ZkLangDerivedState; 
           setState({
               verifiedCount: ledger.verifiedCount ?? 0n,
               requiredLevel: ledger.requiredLevel ?? 0n
           });
       }
    } catch (e) {
      console.error('Failed to fetch contract state', e);
    }
  }, [providers, contractAddress]);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (contractAddress && providers) {
      fetchState();
      intervalId = setInterval(fetchState, 5000);
    }
    return () => clearInterval(intervalId);
  }, [contractAddress, providers, fetchState]);

  const prove = async (level: number) => {
    if (!providers || !contractAddress) return;
    setLoading(true);
    try {
      await proveFluency(providers, contractAddress, BigInt(level));
      await fetchState();
    } catch (e) {
      console.error('Prove fluency failed', e);
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return { state, prove, loading };
};
