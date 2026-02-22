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

const Appeals = () => {
    const [appeals, setAppeals] = React.useState([]);
    const [deniedClaims, setDeniedClaims] = React.useState([]);
    const [selectedAppeal, setSelectedAppeal] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    const fetchData = async () => {
        try {
            const appealsRes = await fetch('http://127.0.0.1:8080/api/appeals');
            const appealsData = await appealsRes.json();

            const denialsRes = await fetch('http://127.0.0.1:8080/api/denials/critical');
            const denialsData = await denialsRes.json();

            setAppeals(appealsData);
            setDeniedClaims(denialsData);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching appeals data:', err);
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchData();
    }, []);

    const generateDraft = async (claim) => {
        try {
            const res = await fetch('http://127.0.0.1:8080/api/appeals/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    claimId: claim.claim,
                    payer: claim.payer,
                    reason: claim.reason,
                    patientName: 'Simulation Patient' // In a real app we'd pull this from patient-service
                })
            });
            const data = await res.json();
            setSelectedAppeal({
                claimId: claim.claim,
                payer: claim.payer,
                text: data.draftText
            });
            fetchData();
        } catch (err) {
            console.error('Draft generation failed:', err);
        }
    };

    if (loading) return <div className="p-20 text-center font-bold text-slate-400">Loading Appeal Center...</div>;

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
                    <button className="w-full py-3 bg-medical-800 text-white rounded-xl font-bold hover:bg-medical-700 transition-all text-xs outline-none focus:ring-2 focus:ring-medical-400">
                        Execute Auto-Correction
                    </button>
                </div>
            </div>

            {/* Denied Claims List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800 dark:text-white">Review Required: Denied Claims</h4>
                </div>

                <div className="card p-0 overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                                <th className="px-6 py-4">Claim ID & Payer</th>
                                <th className="px-6 py-4">Denial Reason</th>
                                <th className="px-6 py-4">Impact</th>
                                <th className="px-6 py-4">Success Prob.</th>
                                <th className="px-6 py-4 text-center">AI Appeal</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                            {deniedClaims.map((claim) => (
                                <tr key={claim.claim} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800 dark:text-slate-200">{claim.claim}</div>
                                        <div className="text-xs text-slate-500">{claim.payer}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-rose-600 font-medium">
                                            <AlertCircle size={14} />
                                            <span className="text-xs">{claim.reason}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-black dark:text-white">{claim.impact}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                <div className={`h-full bg-emerald-500`} style={{ width: claim.prob }}></div>
                                            </div>
                                            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{claim.prob}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => generateDraft(claim)}
                                            className="px-3 py-1 bg-medical-50 dark:bg-medical-900/30 text-medical-800 dark:text-medical-400 rounded-md text-[10px] font-bold border border-medical-100 dark:border-medical-900 hover:bg-medical-100 transition-all">
                                            GENERATE DRAFT
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <ChevronRight size={16} className="text-slate-300" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* AI Preview Modal (Mockup inline for demo) */}
            {selectedAppeal && (
                <div className="card border-medical-200 bg-white dark:bg-slate-900 shadow-xl overflow-hidden p-0 animate-in fade-in slide-in-from-bottom-4">
                    <div className="p-4 border-b border-medical-100 dark:border-slate-800 bg-medical-50/50 dark:bg-medical-900/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <FileCheck2 className="text-medical-600" size={18} />
                            <h5 className="font-bold text-sm text-slate-800 dark:text-white">Appeal Draft Preview: {selectedAppeal.claimId}</h5>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">Optimized for {selectedAppeal.payer}</span>
                            <button onClick={() => setSelectedAppeal(null)} className="text-slate-400 hover:text-slate-600"><RotateCcw size={14} /></button>
                        </div>
                    </div>
                    <div className="p-8 font-serif text-sm text-slate-700 dark:text-slate-400 space-y-4 max-h-[400px] overflow-y-auto whitespace-pre-wrap">
                        {selectedAppeal.text}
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
                            <button onClick={() => { alert('Appeal Submitted Successfully!'); setSelectedAppeal(null); }} className="px-6 py-2 bg-medical-800 text-white text-xs font-bold rounded-lg hover:bg-medical-700 transition-all">Submit Appeal</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Appeals;
