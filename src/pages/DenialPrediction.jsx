import React from 'react';
import {
    AlertCircle,
    ChevronRight,
    BrainCircuit,
    ShieldAlert,
    Zap,
    BarChart,
    Target,
    FileSearch,
    CheckCircle2,
    AlertTriangle
} from 'lucide-react';
import {
    ResponsiveContainer,
    BarChart as ReBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Cell
} from 'recharts';

const reasonData = [
    { name: 'Auth Missing', value: 34 },
    { name: 'Coding Error', value: 28 },
    { name: 'Eligibility', value: 22 },
    { name: 'Duplicate', value: 16 },
];

const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];

const DenialPrediction = () => {
    return (
        <div className="space-y-8">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card bg-slate-900 border-0 flex flex-col items-center justify-center p-8 text-white relative overflow-hidden group">
                    <div className="relative z-10 text-center">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Current Prediction Heat</p>
                        <div className="text-5xl font-black mb-2 flex items-baseline gap-1">
                            4.2<span className="text-xl text-slate-500">%</span>
                        </div>
                        <p className="text-xs font-bold text-emerald-400">LOW PROBABILITY</p>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500"></div>
                    <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-medical-800/20 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
                </div>

                <div className="card col-span-2 flex items-center gap-8 justify-between">
                    <div className="space-y-1 flex-1">
                        <h4 className="font-bold text-slate-800">Proactive Prevention Active</h4>
                        <p className="text-sm text-slate-500 leading-relaxed">AI Agents are currently scanning all submitted claims for common denial patterns based on historical payer data.</p>
                        <div className="pt-4 flex items-center gap-6">
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Saved Revenue</p>
                                <p className="text-xl font-extrabold text-medical-800">$12,450.00</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Claims Flagged</p>
                                <p className="text-xl font-extrabold text-medical-800">14</p>
                            </div>
                        </div>
                    </div>
                    <div className="w-24 h-24 bg-medical-50 rounded-full flex items-center justify-center text-medical-800 group border-4 border-white shadow-xl">
                        <ShieldAlert size={40} className="group-hover:scale-110 transition-transform" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Denial Reasons Chart */}
                <div className="card">
                    <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <BarChart size={20} className="text-slate-400" />
                        Predicted Denial Reasons
                    </h4>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <ReBarChart data={reasonData} layout="vertical" margin={{ left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={100} />
                                <Tooltip cursor={{ fill: 'transparent' }} />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                                    {reasonData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                    ))}
                                </Bar>
                            </ReBarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* High Risk Claims */}
                <div className="card flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h4 className="font-bold text-slate-800 flex items-center gap-2">
                            <Target size={20} className="text-rose-500" />
                            Critical Priority Claims
                        </h4>
                        <button className="text-xs font-bold text-medical-800 hover:underline">View All Risk List</button>
                    </div>
                    <div className="space-y-4 flex-1">
                        <RiskItem
                            claim="#CLM-08291"
                            payer="Aetna"
                            prob="94%"
                            reason="Pre-auth Missing"
                            impact="$4,200"
                        />
                        <RiskItem
                            claim="#CLM-09102"
                            payer="United"
                            prob="82%"
                            reason="Modifier Conflict"
                            impact="$1,850"
                        />
                        <RiskItem
                            claim="#CLM-08332"
                            payer="Cigna"
                            prob="76%"
                            reason="Bundling Error"
                            impact="$940"
                        />
                    </div>
                </div>
            </div>

            {/* AI Explanation Detail */}
            <div className="card border-medical-200 bg-medical-50/20">
                <div className="flex items-center gap-3 mb-4">
                    <BrainCircuit className="text-medical-600" size={24} />
                    <h4 className="font-bold text-slate-800">Deep Insights: Aetna Denial Patterns</h4>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    I've identified a 25% increase in denials for procedure code **43239 (EGD BIOP)** from Aetna when submitted with diagnosis code **K21.9 (GERD)** alone. Adding documentation for persistent dysphagia increased approval rates by 40% in regional peers.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-medical-100">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                            <CheckCircle2 size={16} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-800">Auto-fix Recommendation</p>
                            <p className="text-xs text-slate-500">Enable Agent to automatically append clinical evidence.</p>
                        </div>
                        <button className="ml-auto px-3 py-1 bg-medical-800 text-white rounded-lg text-[10px] font-bold">ACTIVATE</button>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-xl border border-medical-100">
                        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                            <Zap size={16} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-800">Rule Update Suggested</p>
                            <p className="text-xs text-slate-500">Update pre-submission validation logic for Aetna.</p>
                        </div>
                        <button className="ml-auto px-3 py-1 border border-medical-200 text-medical-800 rounded-lg text-[10px] font-bold">REVIEW RULE</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RiskItem = ({ claim, payer, prob, reason, impact }) => (
    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-white hover:shadow-md transition-all">
        <div className="flex items-center gap-4">
            <div className="text-rose-500 bg-rose-50 p-2 rounded-lg">
                <AlertTriangle size={20} />
            </div>
            <div>
                <p className="text-sm font-bold text-slate-800">{claim} <span className="text-slate-400 font-normal">({payer})</span></p>
                <p className="text-xs text-slate-500">{reason}</p>
            </div>
        </div>
        <div className="flex items-center gap-6">
            <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Probability</p>
                <p className="text-lg font-black text-rose-500 leading-none">{prob}</p>
            </div>
            <div className="text-right w-20">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Impact</p>
                <p className="text-sm font-bold text-slate-800 leading-none">{impact}</p>
            </div>
            <ChevronRight size={16} className="text-slate-300 group-hover:text-medical-800 group-hover:translate-x-1 transition-all" />
        </div>
    </div>
);

export default DenialPrediction;
