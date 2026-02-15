import React, { useState, useContext } from 'react';
import { ZkLangContext } from '../../modules/midnight/zklang-sdk/contexts/ZkLangProvider';
import { MidnightWallet } from '../../modules/midnight/wallet-widget/ui/midnightWallet';
import { useWallet } from '../../modules/midnight/wallet-widget/hooks/useWallet';
import { Lock, Shield, CheckCircle2, Loader2, Award, ArrowRight } from 'lucide-react';

export const FluencyVerifier: React.FC = () => {
    const context = useContext(ZkLangContext);
    const { status } = useWallet();
    const isConnected = status?.status === 'connected';
    
    const [contractAddressInput, setContractAddressInput] = useState('');
    const [fluencyLevel, setFluencyLevel] = useState<number>(0);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    if (!context) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-400 gap-2">
                <Loader2 className="animate-spin" /> Loading ZK SDK...
            </div>
        );
    }

    const {
        contract,
        contractState,
        loading,
        error,
        joinContract,
        proveFluency
    } = context;

    const handleJoin = () => {
        if (contractAddressInput) {
            joinContract(contractAddressInput.trim());
        }
    };

    const handleProve = async () => {
        if (fluencyLevel > 0) {
            try {
                setSuccessMessage(null);
                await proveFluency(fluencyLevel);
                setSuccessMessage("Proof verified on-chain! Your fluency score has been counted without revealing the value.");
                setFluencyLevel(0);
            } catch (e) {
                // Error is handled by context provider
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-4 font-sans">
            <div className="max-w-2xl w-full text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-medium mb-4">
                    <Shield size={12} className="text-purple-400" />
                    <span>Privacy-Preserving Architecture</span>
                </div>
                <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                    ZKLang Fluency Verifier
                </h1>
                <p className="text-slate-400 text-lg">
                    Prove your language proficiency on the Midnight Network without revealing your exact score.
                </p>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg mb-6 max-w-md w-full animate-in fade-in slide-in-from-top-2">
                    <div className="font-semibold mb-1">Error Occurred</div>
                    <div className="text-sm opacity-90">{error}</div>
                </div>
            )}

            {successMessage && (
                <div className="bg-green-500/10 border border-green-500/50 text-green-200 p-4 rounded-lg mb-6 max-w-md w-full animate-in fade-in slide-in-from-top-2 flex items-start gap-3">
                    <CheckCircle2 className="shrink-0 text-green-400" />
                    <div>
                        <div className="font-semibold mb-1">Verification Successful</div>
                        <div className="text-sm opacity-90">{successMessage}</div>
                    </div>
                </div>
            )}

            <div className="mb-8 scale-100 hover:scale-[1.02] transition-transform duration-300">
                <MidnightWallet />
            </div>

            {isConnected && (
                <div className="w-full max-w-md space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    {/* Contract Connection Card */}
                    <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800/50 shadow-xl">
                        <h2 className="text-lg font-semibold mb-4 text-purple-300 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-purple-400" />
                            Contract Connection
                        </h2>
                        {!contract ? (
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Paste Contract Address (hex)"
                                    value={contractAddressInput}
                                    onChange={(e) => setContractAddressInput(e.target.value)}
                                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-slate-600"
                                    aria-label="Contract Address Input"
                                />
                                <button
                                    onClick={handleJoin}
                                    disabled={loading || !contractAddressInput}
                                    className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-all flex items-center gap-2"
                                >
                                    {loading ? <Loader2 className="animate-spin" size={18} /> : 'Join'}
                                </button>
                            </div>
                        ) : (
                            <div className="bg-slate-950/50 rounded-lg p-4 border border-green-900/30 flex items-center justify-between group">
                                <div className="space-y-1">
                                    <div className="text-green-400 font-medium flex items-center gap-2 text-sm">
                                        <CheckCircle2 size={14} className="text-green-500" /> Connected to Contract
                                    </div>
                                    <div className="text-xs text-slate-500 font-mono group-hover:text-slate-400 transition-colors" aria-label="Contract Address">
                                        {contractAddressInput.substring(0, 10)}...{contractAddressInput.substring(contractAddressInput.length - 8)}
                                    </div>
                                </div>
                                <button 
                                    onClick={() => window.location.reload()}
                                    className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-red-500/20 rounded-md transition-all border border-transparent hover:border-red-500/30"
                                    aria-label="Disconnect from Contract"
                                >
                                    Disconnect
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Proving Interface */}
                    {contract && (
                        <div className="bg-slate-900/80 backdrop-blur p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Award size={120} />
                            </div>

                            <h2 className="text-xl font-semibold mb-6 text-white flex items-center gap-3 relative z-10">
                                <Award className="text-pink-500" />
                                Prove Fluency
                            </h2>
                            
                            <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                                    <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Global Verifications</div>
                                    <div className="text-3xl font-mono text-white flex items-baseline gap-1">
                                        {contractState?.verifiedCount?.toString() ?? '0'}
                                        <span className="text-xs text-slate-600 font-sans">users</span>
                                    </div>
                                </div>
                                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                                    <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Required Level</div>
                                    <div className="text-3xl font-mono text-purple-200">
                                        {contractState?.requiredLevel?.toString() ?? '-'}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 relative z-10">
                                <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                                    <div className="flex items-center justify-between mb-3">
                                        <label className="text-sm font-medium text-slate-300">Your Fluency Level</label>
                                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                                            <Lock size={10} /> Private Input
                                        </div>
                                    </div>
                                    
                                    <div className="relative">
                                        <input
                                            type="number"
                                            min="1"
                                            max="100"
                                            placeholder="Enter level (1-100)"
                                            value={fluencyLevel || ''}
                                            onChange={(e) => setFluencyLevel(parseInt(e.target.value) || 0)}
                                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all font-mono text-lg"
                                            aria-label="Fluency Level Input"
                                        />
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2 ml-1">
                                        This value never leaves your device. Only the proof is submitted.
                                    </p>
                                </div>

                                <button
                                    onClick={handleProve}
                                    disabled={loading || fluencyLevel <= 0}
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2 group/btn"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="animate-spin" /> Generating Zero-Knowledge Proof...
                                        </>
                                    ) : (
                                        <>
                                            Verify Fluency <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
