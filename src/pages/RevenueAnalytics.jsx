import React from 'react';
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    Calendar,
    Download,
    Filter,
    PieChart as PieChartIcon,
    Activity,
    DollarSign,
    ArrowRightLeft
} from 'lucide-react';
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    AreaChart,
    Area,
    BarChart,
    Bar,
    Cell
} from 'recharts';

const RevenueAnalytics = () => {
    const [forecast, setForecast] = React.useState([]);
    const [payers, setPayers] = React.useState([]);
    const [vitals, setVitals] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    const fetchData = async () => {
        try {
            const [forRes, payRes, vitRes] = await Promise.all([
                fetch('http://127.0.0.1:8080/api/analytics/forecast'),
                fetch('http://127.0.0.1:8080/api/analytics/payers'),
                fetch('http://127.0.0.1:8080/api/analytics/vitals')
            ]);

            setForecast(await forRes.json());
            setPayers(await payRes.json());
            setVitals(await vitRes.json());
            setLoading(false);
        } catch (err) {
            console.error('Error fetching analytics data:', err);
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <div className="p-20 text-center font-bold text-slate-400 font-medical">Analyzing Revenue Trends...</div>;
    return (
        <div className="space-y-8">
            {/* Analytics Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-medical-100 text-medical-800 rounded-lg">
                        <Activity size={20} />
                    </div>
                    <h3 className="text-xl font-bold dark:text-white">Predictive Revenue Intelligence</h3>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg text-xs font-bold flex items-center gap-2">
                        <Calendar size={14} /> Custom Range
                    </button>
                    <button className="btn-primary flex items-center gap-2">
                        <Download size={14} /> Export BI Report
                    </button>
                </div>
            </div>

            {/* Primary Forecast Chart */}
            <div className="card p-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h4 className="font-bold text-slate-800 dark:text-white">Revenue Forecast (Q1-Q3)</h4>
                        <p className="text-xs text-slate-500">AI-driven projection based on historical collection cycles and patient volume.</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-medical-800"></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">Actual</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 border-2 border-medical-300 border-dashed rounded-full"></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">Forecast</span>
                        </div>
                    </div>
                </div>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={forecast}>
                            <defs>
                                <linearGradient id="colorAct" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0e8fe9" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#0e8fe9" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `$${v}k`} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', backgroundColor: '#0f172a', color: '#fff' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Area type="monotone" dataKey="actual" stroke="#0e8fe9" strokeWidth={3} fillOpacity={1} fill="url(#colorAct)" />
                            <Line type="monotone" dataKey="forecast" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Payer Performance */}
                <div className="card">
                    <h4 className="font-bold text-slate-800 dark:text-white mb-6">Payer Performance Matrix</h4>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={payers}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="collection" fill="#004c86" radius={[4, 4, 0, 0]} barSize={20} name="Collection %" />
                                <Bar dataKey="turnaround" fill="#38abf7" radius={[4, 4, 0, 0]} barSize={20} name="Days to Pay" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Efficiency Scorecard */}
                <div className="card space-y-6">
                    <h4 className="font-bold text-slate-800 dark:text-white">RCM Efficiency Vitals</h4>
                    <div className="space-y-4">
                        {Array.isArray(vitals) && vitals.map((v, i) => (
                            <EfficiencyRow
                                key={i}
                                label={v.label}
                                value={v.value}
                                target={v.target}
                                reverse={v.reverse}
                                unit={v.unit}
                            />
                        ))}
                    </div>

                    <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <TrendingUp className="text-emerald-500" />
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase">Quarterly Alpha</p>
                                <p className="text-sm font-bold text-slate-800 dark:text-white">You are outperforming similar facilities by 8%.</p>
                            </div>
                        </div>
                        <button className="p-2 hover:bg-slate-50 rounded-full"><ChevronRight size={20} className="text-slate-300" /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const EfficiencyRow = ({ label, value, target, reverse, unit }) => {
    const isGood = reverse ? parseFloat(value) <= parseFloat(target) : parseFloat(value) >= parseFloat(target);

    return (
        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-transparent hover:border-medical-100 transition-all">
            <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{label}</p>
                <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-lg font-black text-slate-800 dark:text-white">{value}</span>
                    {unit && <span className="text-[10px] text-slate-400 font-bold">{unit}</span>}
                </div>
            </div>
            <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Target</p>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{target}</span>
                    <div className={`w-2 h-2 rounded-full ${isGood ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-rose-500'}`}></div>
                </div>
            </div>
        </div>
    );
};

export default RevenueAnalytics;
