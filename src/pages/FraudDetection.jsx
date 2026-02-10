import React from 'react';
import {
    Lock,
    ShieldAlert,
    Search,
    AlertTriangle,
    Activity,
    UserX,
    ArrowRight,
    TrendingUp,
    Fingerprint,
    FileSearch,
    CheckCircle2,
    XCircle
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const riskLogs = [
    { id: 'ANM-9021', type: 'Unusual Volume', provider: 'Clearview Ortho', score: 85, status: 'Flagged' },
    { id: 'ANM-8824', type: 'Upcoding Pattern', provider: 'Wellness Clinic', score: 92, status: 'Investigation' },
    { id: 'ANM-7251', type: 'Duplicate Billing', provider: 'Mercy Gen', score: 74, status: 'Under Review' },
];

const FraudDetection = () => {
    return (
        <div className="space-y-8">
            {/* Risk Summary Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card bg-rose-900 text-white border-0 flex flex-col justify-between p-8 relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-[10px] font-bold text-rose-300 uppercase tracking-[0.2em] mb-4">Total Fraud Risk Exposure</p>
                        <h3 className="text-4xl font-black mb-2">$1.24M</h3>
                        <p className="text-xs text-rose-200">Attempted anomalies detected in last 30 days.</p>
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4">
                        <ShieldAlert size={120} />
                    </div>
                    <button className="relative z-10 mt-8 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-all border border-white/20">
                        View Live Threat Map
                    </button>
                </div>

                <div className="card col-span-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-8">
                        <h4 className="font-bold text-slate-800 dark:text-white">Anomaly Trends over Time</h4>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">High Risk Events</span>
                        </div>
                    </div>
                    <div className="h-40 w-full bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 border-dashed flex items-end px-4 gap-2">
                        {[20, 45, 30, 60, 80, 50, 40, 90, 70, 35, 25, 60, 40, 30, 55, 75, 85, 95, 60, 45, 30, 25, 40, 65, 80].map((h, i) => (
                            <div key={i} className={`flex-1 ${h > 70 ? 'bg-rose-500' : 'bg-slate-300 dark:bg-slate-700'} rounded-t-sm`} style={{ height: `${h}%` }}></div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Live Surveillance Log */}
                <div className="card flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <Activity className="text-rose-600" size={20} />
                            <h4 className="font-bold text-slate-800 dark:text-white">AI Surveillance Stream</h4>
                        </div>
                        <button className="text-[10px] font-bold text-rose-600 hover:underline tracking-widest uppercase">Clear History</button>
                    </div>
                    <div className="space-y-4 flex-1">
                        {riskLogs.map((log) => (
                            <div key={log.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 group hover:border-rose-200 transition-all flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-lg ${log.score > 90 ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                                        <AlertTriangle size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-white">{log.type} <span className="text-slate-400 font-normal">({log.provider})</span></p>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{log.id} • Risk Score: {log.score}/100</p>
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-300">
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Deep Investigation Panel */}
                <div className="card bg-slate-900 border-0 text-white flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <Fingerprint className="text-medical-400" size={24} />
                            <h4 className="font-bold">Investigation Hub</h4>
                        </div>
                        <div className="p-4 bg-slate-800 rounded-xl space-y-4 mb-6">
                            <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Active Cases</span>
                                <span className="text-xl font-black">12</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Provider Audit</span>
                                <span className="text-xl font-black text-amber-400">4</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Auto-Blocked UI</span>
                                <CheckCircle2 size={18} className="text-emerald-500" />
                            </div>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed italic">
                            "Self-learning models have flagged Wellness Clinic for possible 'unbundling' tactics on 20% of all submitted orthopedic claims."
                        </p>
                    </div>
                    <div className="mt-8 flex gap-3">
                        <button className="flex-1 py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                            <UserX size={16} /> Block Provider
                        </button>
                        <button className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                            <FileSearch size={16} /> Open Audit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FraudDetection;
