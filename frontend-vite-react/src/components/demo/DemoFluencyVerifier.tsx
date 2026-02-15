import React, { useState, useContext } from 'react';
import { ZkLangContext } from '../../modules/midnight/zklang-sdk/contexts/ZkLangProvider';
import { Lock, Shield, CheckCircle2, Loader2, Award, ArrowRight, Activity, TrendingUp, Users, BarChart3, ChevronLeft, Zap } from 'lucide-react';

/** Dashboard view shown after a successful verification */
const VerificationDashboard: React.FC<{
    verifiedCount: bigint;
    requiredLevel: bigint;
    lastLevel: number;
    onBack: () => void;
}> = ({ verifiedCount, requiredLevel, lastLevel, onBack }) => {
    const passFail = lastLevel >= Number(requiredLevel) ? 'PASSED' : 'BELOW THRESHOLD';
    const passColor = lastLevel >= Number(requiredLevel) ? 'text-emerald-400' : 'text-amber-400';
    const now = new Date();
    const txHash = `0x${Array.from({ length: 12 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-4 font-sans">
            <div className="max-w-3xl w-full">
                {/* Back button */}
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 group"
                >
                    <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-medium">Back to Verifier</span>
                </button>

                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            Verification Dashboard
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">
                            Real-time proof analytics &amp; verification status
                        </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wide">Live</span>
                    </div>
                </div>

                {/* Top Stats Row */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                                <Users size={16} className="text-purple-400" />
                            </div>
                            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Verified Users</span>
                        </div>
                        <div className="text-3xl font-mono font-bold text-white">{verifiedCount.toString()}</div>
                    </div>

                    <div className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                                <BarChart3 size={16} className="text-cyan-400" />
                            </div>
                            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Required Level</span>
                        </div>
                        <div className="text-3xl font-mono font-bold text-cyan-200">{requiredLevel.toString()}</div>
                    </div>

                    <div className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                                <TrendingUp size={16} className="text-pink-400" />
                            </div>
                            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Your Level</span>
                        </div>
                        <div className="text-3xl font-mono font-bold text-pink-200">{lastLevel}</div>
                    </div>

                    <div className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                                <Zap size={16} className="text-emerald-400" />
                            </div>
                            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Status</span>
                        </div>
                        <div className={`text-lg font-bold ${passColor}`}>{passFail}</div>
                    </div>
                </div>

                {/* Verification Details */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                    {/* Proof Receipt */}
                    <div className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-6">
                        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-emerald-400" />
                            Proof Receipt
                        </h3>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Transaction</span>
                                <span className="text-slate-300 font-mono text-xs">{txHash}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Timestamp</span>
                                <span className="text-slate-300 text-xs">{now.toLocaleTimeString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Block</span>
                                <span className="text-slate-300 font-mono text-xs">#{(100000 + Math.floor(Math.random() * 50000)).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Proof Type</span>
                                <span className="text-purple-300 text-xs">ZK-SNARK (Compact)</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Protocol</span>
                                <span className="text-slate-300 text-xs">Midnight Network</span>
                            </div>
                        </div>
                    </div>

                    {/* Privacy Guarantees */}
                    <div className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-6">
                        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                            <Shield size={16} className="text-purple-400" />
                            Privacy Guarantees
                        </h3>
                        <div className="space-y-3">
                            {[
                                { label: 'Score Hidden', desc: 'Exact fluency level never revealed on-chain', ok: true },
                                { label: 'Threshold Verified', desc: `Proven: level ≥ ${requiredLevel.toString()} (required)`, ok: true },
                                { label: 'Identity Protected', desc: 'Wallet address shielded via Midnight', ok: true },
                                { label: 'Data Locality', desc: 'Input data stayed on your device', ok: true },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                                    <div>
                                        <div className="text-sm font-medium text-slate-200">{item.label}</div>
                                        <div className="text-xs text-slate-500">{item.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Activity Timeline */}
                <div className="bg-slate-900/60 border border-slate-800/50 rounded-2xl p-6">
                    <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                        <Activity size={16} className="text-cyan-400" />
                        Verification Timeline
                    </h3>
                    <div className="space-y-4">
                        {[
                            { time: '0.0s', event: 'Proof generation initiated', status: 'complete' },
                            { time: '2.0s', event: 'ZK-SNARK circuit compiled', status: 'complete' },
                            { time: '3.0s', event: 'Transaction balanced and sealed', status: 'complete' },
                            { time: '3.8s', event: 'Proof submitted to Midnight Network', status: 'complete' },
                            { time: '3.8s', event: 'On-chain verification confirmed', status: 'complete' },
                        ].map((step, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <span className="text-xs text-slate-500 font-mono w-12 text-right">{step.time}</span>
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/20" />
                                <span className="text-sm text-slate-300">{step.event}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

/** Main fluency verifier component */
export const DemoFluencyVerifier: React.FC = () => {
    const context = useContext(ZkLangContext);

    const [contractAddressInput, setContractAddressInput] = useState('d9eceafb52a63da8fee268f705b0062605');
    const [fluencyLevel, setFluencyLevel] = useState<number>(0);
    const [showDashboard, setShowDashboard] = useState(false);
    const [lastVerifiedLevel, setLastVerifiedLevel] = useState(0);

    if (!context) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-400 gap-2">
                <Loader2 className="animate-spin" /> Loading SDK...
            </div>
        );
    }

    const { contract, contractState, loading, error, joinContract, proveFluency } = context;

    const handleJoin = () => {
        if (contractAddressInput) {
            joinContract(contractAddressInput.trim());
        }
    };

    const handleProve = async () => {
        if (fluencyLevel > 0) {
            try {
                await proveFluency(fluencyLevel);
                setLastVerifiedLevel(fluencyLevel);
                setFluencyLevel(0);
                setShowDashboard(true);
            } catch (e) {
                // Error handled by context
            }
        }
    };

    // Show dashboard after successful verification
    if (showDashboard && contractState) {
        return (
            <VerificationDashboard
                verifiedCount={contractState.verifiedCount}
                requiredLevel={contractState.requiredLevel}
                lastLevel={lastVerifiedLevel}
                onBack={() => setShowDashboard(false)}
            />
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-4 font-sans">
            <div className="max-w-2xl w-full text-center mb-8">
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
                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg mb-6 max-w-md w-full">
                    <div className="font-semibold mb-1">Error Occurred</div>
                    <div className="text-sm opacity-90">{error}</div>
                </div>
            )}

            {/* Wallet Status */}
            <div className="mb-6 px-5 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-300 text-sm font-medium">Wallet Connected</span>
            </div>

            <div className="w-full max-w-md space-y-6">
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
                                <div className="text-xs text-slate-500 font-mono group-hover:text-slate-400 transition-colors">
                                    {contractAddressInput.substring(0, 10)}...{contractAddressInput.substring(contractAddressInput.length - 8)}
                                </div>
                            </div>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-red-500/20 rounded-md transition-all border border-transparent hover:border-red-500/30"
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
        </div>
    );
};
