import React from 'react';
import {
    FileText,
    RotateCcw,
    Search,
    Filter,
    CheckCircle2,
    AlertCircle,
    FileCheck2,
    BrainCircuit,
    Zap,
    ChevronRight,
    TrendingUp,
    MessageSquareQuote
} from 'lucide-react';

const claims = [
    { id: 'DEN-49102', patient: 'James Wilson', payer: 'Aetna', amount: '$4,200', reason: 'Missing Prior Auth', probability: '84%', status: 'Drafting' },
    { id: 'DEN-58291', patient: 'Maria Garcia', payer: 'United', amount: '$1,850', reason: 'Incomplete Records', probability: '92%', status: 'Ready' },
    { id: 'DEN-39103', patient: 'Robert Chen', payer: 'Medicare', amount: '$12,400', reason: 'Medical Necessity', probability: '45%', status: 'Review' },
];

const Appeals = () => {
    return (
        <div className="space-y-8">
            {/* Top Section: AI Appeal Intelligence */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="card lg:col-span-2 flex flex-col justify-between bg-gradient-to-br from-white to-medical-50/30 dark:from-slate-900 dark:to-medical-950/20">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-medical-800 rounded-2xl flex items-center justify-center text-white shadow-lg">
                            <BrainCircuit size={28} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white">AI Appeal Generator</h3>
                            <p className="text-sm text-slate-500">I can draft legal medical appeals based on payer-specific policies.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-6 py-6 border-y border-medical-100 dark:border-slate-800">
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Success Rate</p>
                            <p className="text-2xl font-black text-emerald-600">68%</p>
                            <p className="text-[10px] text-slate-500">+12% vs Manual</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Time Saved</p>
                            <p className="text-2xl font-black text-medical-800 dark:text-medical-400">420<span className="text-xs font-bold text-slate-400 ml-1">hrs</span></p>
                            <p className="text-[10px] text-slate-500">This month</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Recovered</p>
                            <p className="text-2xl font-black text-slate-800 dark:text-white">$84K</p>
                            <p className="text-[10px] text-slate-500">Projected</p>
                        </div>
                    </div>
                    <div className="mt-6 flex gap-3">
                        <button className="btn-primary">Generate Batch Appeal</button>
                        <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg text-sm font-bold text-slate-600 dark:text-slate-300">Policy Browser</button>
                    </div>
                </div>

                <div className="card bg-slate-900 border-0 flex flex-col text-white">
                    <div className="flex items-center gap-2 mb-4">
                        <Zap className="text-amber-400" size={18} />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Insight</span>
                    </div>
                    <h4 className="font-bold text-lg mb-2">Automated Resubmission</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                        UnitedHealthcare has updated its clinical policy for oncology authorizations. 4 pending appeals can be auto-corrected without manual review.
                    </p>
                    <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-700 rounded-xl mb-6">
                        <p className="text-[10px] font-bold text-slate-500">Drag Appeal Draft Here to Validate</p>
                    </div>
                    <button className="w-full py-3 bg-medical-800 text-white rounded-xl font-bold hover:bg-medical-700 transition-all text-xs">
                        Execute Auto-Correction
                    </button>
                </div>
            </div>

            {/* Denied Claims List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800 dark:text-white">Review Required: Denied Claims</h4>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                            <input type="text" placeholder="Search denials..." className="pl-9 pr-4 py-1.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg text-xs" />
                        </div>
                    </div>
                </div>

                <div className="card p-0 overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                                <th className="px-6 py-4">Claim ID & Patient</th>
                                <th className="px-6 py-4">Denial Reason</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Success Prob.</th>
                                <th className="px-6 py-4 text-center">AI Appeal</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                            {claims.map((claim) => (
                                <tr key={claim.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800 dark:text-slate-200">{claim.id}</div>
                                        <div className="text-xs text-slate-500">{claim.patient} • {claim.payer}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-rose-600 font-medium">
                                            <AlertCircle size={14} />
                                            <span className="text-xs">{claim.reason}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-black dark:text-white">{claim.amount}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                <div className={`h-full bg-emerald-500`} style={{ width: claim.probability }}></div>
                                            </div>
                                            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{claim.probability}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="px-3 py-1 bg-medical-50 dark:bg-medical-900/30 text-medical-800 dark:text-medical-400 rounded-md text-[10px] font-bold border border-medical-100 dark:border-medical-900 hover:bg-medical-100 transition-all">
                                            GENERATE DRAFT
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-300">
                                            <ChevronRight size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* AI Preview Modal (Mockup inline for demo) */}
            <div className="card border-medical-200 bg-white dark:bg-slate-900 shadow-xl overflow-hidden p-0">
                <div className="p-4 border-b border-medical-100 dark:border-slate-800 bg-medical-50/50 dark:bg-medical-900/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <FileCheck2 className="text-medical-600" size={18} />
                        <h5 className="font-bold text-sm text-slate-800 dark:text-white">Appeal Draft Preview: #DEN-49102</h5>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">Optimized for Aetna</span>
                        <button className="text-slate-400 hover:text-slate-600"><RotateCcw size={14} /></button>
                    </div>
                </div>
                <div className="p-8 font-serif text-sm text-slate-700 dark:text-slate-400 space-y-4 max-h-60 overflow-y-auto">
                    <p className="font-bold text-slate-800 dark:text-white">To: Aetna Appeals Department</p>
                    <p>Subject: Appeal for Claim #DEN-49102 - Patient: James Wilson</p>
                    <p>
                        This letter serves as a formal appeal regarding the denial of the above-referenced claim. The denial reason cited as "Missing Prior Authorization" is being contested based on the medical necessity established in the clinical encounter E-99214.
                    </p>
                    <p>
                        Patient presented with acute clinical symptoms requiring immediate intervention. Per Aetna Clinical Policy Bulletin #0482, emergency presentations with stabilization requirements do not require prior authorization if...
                    </p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                            <MessageSquareQuote size={14} className="text-medical-600" />
                            <span className="text-[10px] font-bold text-slate-400">Tone: Professional / Assertive</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-bold text-slate-600 dark:text-slate-200 rounded-lg">Edit Manually</button>
                        <button className="px-6 py-2 bg-medical-800 text-white text-xs font-bold rounded-lg hover:bg-medical-700 transition-all">Submit Appeal</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Appeals;
