import { findDeployedContract } from '@midnight-ntwrk/midnight-js-contracts';
import { type ContractAddress } from '@midnight-ntwrk/compact-runtime';
import { type ZkLangProviders, type DeployedZkLangContract, ZkLangPrivateStateId } from './common-types';

import { Contract } from '@eddalabs/counter-contract/src/managed/zklang/contract/index.js';
import { CompiledContract } from '@midnight-ntwrk/compact-js';

export const joinZkLangContract = async (
    providers: ZkLangProviders,
    contractAddress: ContractAddress
): Promise<DeployedZkLangContract> => {
    const compiledContract = CompiledContract.make(
        'zklang',
        Contract
    ).pipe(CompiledContract.withVacantWitnesses);
    
    const contract = await findDeployedContract(providers, {
        contractAddress: contractAddress.trim() as ContractAddress,
        compiledContract: compiledContract as any,
        privateStateId: ZkLangPrivateStateId,
        initialPrivateState: { privateCounter: 0 },
    });
    return contract;
};

export const proveFluency = async (
    providers: ZkLangProviders,
    contractAddress: ContractAddress,
    level: bigint
): Promise<void> => {
    const contract = await joinZkLangContract(providers, contractAddress);
    await contract.callTx.proveFluency(level);
};
