export function ledger(stateOrChargedState: any): {
    readonly verifiedCount: bigint;
    readonly requiredLevel: bigint;
};
export class Contract {
    constructor(...args_0: any[]);
    witnesses: any;
    circuits: {
        proveFluency: (...args_1: any[]) => {
            result: any[];
            context: any;
            proofData: {
                input: {
                    value: __compactRuntime.Value;
                    alignment: __compactRuntime.Alignment;
                };
                output: undefined;
                publicTranscript: never[];
                privateTranscriptOutputs: never[];
            };
            gasCost: any;
        };
    };
    impureCircuits: {
        proveFluency: (...args_1: any[]) => {
            result: any[];
            context: any;
            proofData: {
                input: {
                    value: __compactRuntime.Value;
                    alignment: __compactRuntime.Alignment;
                };
                output: undefined;
                publicTranscript: never[];
                privateTranscriptOutputs: never[];
            };
            gasCost: any;
        };
    };
    initialState(...args_0: any[]): {
        currentContractState: __compactRuntime.ContractState;
        currentPrivateState: any;
        currentZswapLocalState: __compactRuntime.EncodedZswapLocalState;
    };
    _proveFluency_0(context: any, partialProofData: any, level_0: any): never[];
}
export const pureCircuits: {};
export namespace contractReferenceLocations {
    let tag: string;
    let indices: {};
}
import * as __compactRuntime from '@midnight-ntwrk/compact-runtime';
