
import { type MidnightProviders } from '@midnight-ntwrk/midnight-js-types';
import { type FoundContract } from '@midnight-ntwrk/midnight-js-contracts';
import { type Contract } from '@midnight-ntwrk/compact-js';

/**
 * ZKLang Contract Types
 */

export const ZkLangPrivateStateId = 'counterPrivateState';

export type ZkLangPrivateState = {
  privateCounter: number;
};

export type ZkLangContract = {
  impureCircuits: {
    proveFluency(context: unknown, level: bigint): unknown;
  };
};

export type ZkLangCircuits = 'proveFluency';

export type ZkLangProviders = MidnightProviders<
  ZkLangCircuits,
  typeof ZkLangPrivateStateId,
  ZkLangPrivateState
>;

export type DeployedZkLangContract = FoundContract<Contract.Any>;

export type ZkLangDerivedState = {
  readonly verifiedCount: bigint;
  readonly requiredLevel: bigint;
};
