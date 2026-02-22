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
    const [summary, setSummary] = React.useState(null);
    const [reasons, setReasons] = React.useState([]);
    const [criticalClaims, setCriticalClaims] = React.useState([]);
    const [insights, setInsights] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    const fetchData = async () => {
        try {
            const [sumRes, reaRes, criRes, insRes] = await Promise.all([
                fetch('http://127.0.0.1:8080/api/denials/summary'),
                fetch('http://127.0.0.1:8080/api/denials/reasons'),
                fetch('http://127.0.0.1:8080/api/denials/critical'),
                fetch('http://127.0.0.1:8080/api/denials/insights')
            ]);

            setSummary(await sumRes.json());
            setReasons(await reaRes.json());
            setCriticalClaims(await criRes.json());
            setInsights(await insRes.json());
            setLoading(false);
        } catch (err) {
            console.error('Error fetching denial data:', err);
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <div className="p-20 text-center font-bold text-slate-400">Loading AI Predictions...</div>;

    const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];

    return (
        <div className="space-y-8">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card bg-slate-900 border-0 flex flex-col items-center justify-center p-8 text-white relative overflow-hidden group">
                    <div className="relative z-10 text-center">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Current Prediction Heat</p>
                        <div className="text-5xl font-black mb-2 flex items-baseline gap-1">
                            {summary?.heat?.split('%')[0] || '0'}<span className="text-xl text-slate-500">%</span>
                        </div>
                        <p className="text-xs font-bold text-emerald-400">{summary?.level || 'Unknown'}</p>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500"></div>
                </div>

                <div className="card col-span-2 flex items-center gap-8 justify-between">
                    <div className="space-y-1 flex-1">
                        <h4 className="font-bold text-slate-800">Proactive Prevention Active</h4>
                        <p className="text-sm text-slate-500 leading-relaxed">AI Agents are currently scanning all submitted claims for common denial patterns based on historical payer data.</p>
                        <div className="pt-4 flex items-center gap-6">
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Saved Revenue</p>
                                <p className="text-xl font-extrabold text-medical-800">{summary?.savedRevenue || '$0'}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Claims Flagged</p>
                                <p className="text-xl font-extrabold text-medical-800">{summary?.claimsFlagged || '0'}</p>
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
                            <ReBarChart data={reasons} layout="vertical" margin={{ left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={100} />
                                <Tooltip cursor={{ fill: 'transparent' }} />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                                    {reasons.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
                    <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-2">
                        {criticalClaims.map((item, idx) => (
                            <RiskItem
                                key={idx}
                                claim={item.claim}
                                payer={item.payer}
                                prob={item.prob}
                                reason={item.reason}
                                impact={item.impact}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* AI Explanation Detail */}
            <div className="card border-medical-200 bg-medical-50/20">
                <div className="flex items-center gap-3 mb-4">
                    <BrainCircuit className="text-medical-600" size={24} />
                    <h4 className="font-bold text-slate-800">{insights?.title || 'AI Insights'}</h4>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 whitespace-pre-line">
                    {insights?.explanation || 'No insights available at this time.'}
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
