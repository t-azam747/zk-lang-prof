
import {
  type ZkLangProviders,
  type DeployedZkLangContract,
  type ZkLangDerivedState,
  ZkLangPrivateStateId,
} from "../api/common-types";
import {
  createContext,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { levelPrivateStateProvider } from "@midnight-ntwrk/midnight-js-level-private-state-provider";
import { indexerPublicDataProvider } from "@midnight-ntwrk/midnight-js-indexer-public-data-provider";
import { httpClientProofProvider } from "@midnight-ntwrk/midnight-js-http-client-proof-provider";
import {
  type UnboundTransaction,
  type WalletProvider,
  type MidnightProvider,
} from "@midnight-ntwrk/midnight-js-types";
import { type TransactionId } from "@midnight-ntwrk/ledger-v7";
import * as ledger from "@midnight-ntwrk/ledger-v7";
import {
  fromHex,
  toHex,
} from "@midnight-ntwrk/compact-runtime";
import * as api from "../api";
import { CachedFetchZkConfigProvider } from "../../wallet-widget/utils/providersWrappers/zkConfigProvider";
import { useWallet } from "../../wallet-widget/hooks/useWallet";

export interface ZkLangContextType {
  contract: DeployedZkLangContract | undefined;
  contractState: ZkLangDerivedState | undefined;
  loading: boolean;
  error: string | null;
  joinContract: (address: string) => Promise<void>;
  proveFluency: (level: number) => Promise<void>;
}

export const ZkLangContext = createContext<ZkLangContextType | undefined>(
  undefined,
);

export const ZkLangProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { connectedAPI, serviceUriConfig, status, shieldedAddresses } = useWallet();
  const [contract, setContract] = useState<DeployedZkLangContract | undefined>(
    undefined,
  );
  const [contractState, setContractState] = useState<ZkLangDerivedState | undefined>(
    undefined,
  );
  const [providers, setProviders] = useState<ZkLangProviders | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Construct generic WalletProvider from dApp Connector API
  const walletProvider: WalletProvider | undefined = useMemo(() => {
    if (!connectedAPI || !shieldedAddresses) return undefined;
    
    return {
        getCoinPublicKey(): ledger.CoinPublicKey {
          return shieldedAddresses.shieldedCoinPublicKey as unknown as ledger.CoinPublicKey;
        },
        getEncryptionPublicKey(): ledger.EncPublicKey {
          return shieldedAddresses.shieldedEncryptionPublicKey as unknown as ledger.EncPublicKey;
        },
        async balanceTx(
          tx: UnboundTransaction,
          _ttl?: Date,
        ): Promise<ledger.FinalizedTransaction> {
          try {
            const serializedTx = toHex(tx.serialize());
            const received = await connectedAPI.balanceSealedTransaction(serializedTx);
            return ledger.Transaction.deserialize(
              "signature",
              "proof",
              "binding",
              fromHex(received.tx)
            ) as unknown as ledger.FinalizedTransaction;
          } catch (e: any) {
            console.error("Error balancing transaction", e);
            throw e;
          }
        },
      } as WalletProvider;
  }, [connectedAPI, shieldedAddresses]);

  // Construct MidnightProvider (for transaction submission) from dApp Connector API
  const midnightProvider: MidnightProvider | undefined = useMemo(() => {
    if (!connectedAPI) return undefined;

    return {
      async submitTx(tx: ledger.FinalizedTransaction): Promise<TransactionId> {
        const serialized = toHex(tx.serialize());
        await connectedAPI.submitTransaction(serialized);
        // submitTransaction returns void; return a placeholder TransactionId
        return '' as unknown as TransactionId;
      },
    } as MidnightProvider;
  }, [connectedAPI]);

  // Initialize ZkLang Providers
  useEffect(() => {
    const initProviders = async () => {
      if (!walletProvider || !midnightProvider || !serviceUriConfig) return;
      try {
        const indexerUri = serviceUriConfig.indexerUri;
        const proofServerUri = serviceUriConfig.proverServerUri;

        const zkConfigProvider = new CachedFetchZkConfigProvider(
            `${window.location.origin}/midnight/zklang`,
            fetch.bind(window),
            () => {}
        );

        const newProviders: ZkLangProviders = {
          privateStateProvider: levelPrivateStateProvider({
            privateStateStoreName: ZkLangPrivateStateId,
            walletProvider,
          }),
          publicDataProvider: indexerPublicDataProvider(indexerUri, serviceUriConfig.indexerWsUri),
          zkConfigProvider: zkConfigProvider as any,
          proofProvider: httpClientProofProvider(proofServerUri!, zkConfigProvider),
          walletProvider: walletProvider,
          midnightProvider: midnightProvider,
        };
        setProviders(newProviders);
      } catch (e: any) {
        console.error("Failed to init providers", e);
        setError(e.message);
      }
    };
    
    if (status?.status === 'connected') {
        initProviders();
    }
  }, [status, walletProvider, midnightProvider, serviceUriConfig]);

  const joinContract = useCallback(
    async (address: string) => {
      if (!providers) return;
      try {
        setLoading(true);
        const deployedContract = await api.joinZkLangContract(
          providers,
          address,
        );
        setContract(deployedContract);

        // @ts-ignore - publicSubject might be missing in types but present in runtime
        if (deployedContract.publicSubject) {
             // @ts-ignore
            deployedContract.publicSubject.subscribe((ledger: ZkLangDerivedState) => {
                setContractState(ledger);
            });
        }
      } catch (e: any) {
        console.error("Failed to join contract", e);
        setError(e.message);
      } finally {
        setLoading(false);
      }
    },
    [providers],
  );

  const proveFluency = async (level: number) => {
    if (!contract || !providers) {
      console.error('proveFluency called but contract or providers are undefined', { contract: !!contract, providers: !!providers });
      setError('Cannot verify: contract is not connected. Please join a contract first.');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      console.log('Calling proveFluency with level:', level, 'as BigInt:', BigInt(level));
      await contract.callTx.proveFluency(BigInt(level));
      console.log('proveFluency completed successfully');
    } catch (e: any) {
      console.error("Prove fluency failed", e);
      setError(e.message || 'Failed to prove fluency');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return (
    <ZkLangContext.Provider
      value={{
        contract,
        contractState,
        loading,
        error,
        joinContract,
        proveFluency,
      }}
    >
      {children}
    </ZkLangContext.Provider>
  );
};
