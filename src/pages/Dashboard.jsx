import React from 'react';
import {
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    Clock,
    CheckCircle2,
    AlertCircle,
    BarChart,
    PieChart as PieChartIcon
} from 'lucide-react';
import {
    BarChart as ReBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const revenueData = [
    { name: 'Mon', revenue: 4000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 5000 },
    { name: 'Thu', revenue: 4500 },
    { name: 'Fri', revenue: 6000 },
    { name: 'Sat', revenue: 2000 },
    { name: 'Sun', revenue: 1500 },
];

const denialData = [
    { name: 'Eligibility', value: 40 },
    { name: 'Coding', value: 25 },
    { name: 'Duplicate', value: 20 },
    { name: 'Timely Filing', value: 15 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Dashboard = () => {
    return (
        <div className="space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Total Revenue"
                    value="$4,281,950"
                    trend="+12.5%"
                    trendUp={true}
                    icon={TrendingUp}
                    color="blue"
                />
                <KPICard
                    title="Claim Success Rate"
                    value="94.8%"
                    trend="+2.1%"
                    trendUp={true}
                    icon={CheckCircle2}
                    color="emerald"
                />
                <KPICard
                    title="Denial Rate"
                    value="4.2%"
                    trend="-0.8%"
                    trendUp={false}
                    icon={AlertCircle}
                    color="rose"
                />
                <KPICard
                    title="Avg. Payment Time"
                    value="18.4 Days"
                    trend="-3.2 days"
                    trendUp={false}
                    icon={Clock}
                    color="amber"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="card lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-800">Revenue Performance</h3>
                        <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-2 py-1 outline-none">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0e8fe9" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#0e8fe9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#0e8fe9" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-slate-800 mb-6">Denials by Payer</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={denialData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {denialData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 space-y-2">
                        {denialData.map((item, idx) => (
                            <div key={item.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                                    <span className="text-slate-600">{item.name}</span>
                                </div>
                                <span className="font-semibold text-slate-800">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* AI Recommendation Banner */}
            <div className="bg-medical-50 border border-medical-100 rounded-xl p-6 flex items-start gap-4 shadow-sm">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-medical-800 shrink-0">
                    <BrainCircuit className="text-medical-600" />
                </div>
                <div>
                    <h4 className="font-bold text-medical-900 mb-1">AI Recommendation: Targeted Payer Optimization</h4>
                    <p className="text-medical-700 text-sm leading-relaxed">
                        I've identified that Aetna claims for outpatient surgery have a 15% higher denial rate due to missing prior authorizations. Automating the auth-check for these specific codes could recover an estimated **$124,000** this quarter.
                    </p>
                    <div className="mt-4 flex gap-3">
                        <button className="px-4 py-1.5 bg-medical-800 text-white text-xs font-bold rounded-lg hover:bg-medical-700 transition-all">Start Optimization</button>
                        <button className="px-4 py-1.5 bg-white border border-medical-200 text-medical-800 text-xs font-bold rounded-lg hover:bg-slate-50 transition-all">Dismiss</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const KPICard = ({ title, value, trend, trendUp, icon: Icon, color }) => {
    const colorMap = {
        blue: 'text-blue-600 bg-blue-50',
        emerald: 'text-emerald-600 bg-emerald-50',
        rose: 'text-rose-600 bg-rose-50',
        amber: 'text-amber-600 bg-amber-50',
    };

    return (
        <div className="card">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg ${colorMap[color]}`}>
                    <Icon size={20} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {trend}
                    {trendUp ? <ArrowUpRight size={14} /> : <TrendingDown size={14} />}
                </div>
            </div>
            <div>
                <p className="text-sm font-medium text-slate-500">{title}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
            </div>
        </div>
    );
};

export default Dashboard;

import { BrainCircuit } from 'lucide-react';
