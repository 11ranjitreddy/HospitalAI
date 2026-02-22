import React from 'react';
import {
    Plus,
    Search,
    Filter,
    Clock,
    CheckCircle2,
    AlertCircle,
    BrainCircuit,
    FileSpreadsheet,
    ArrowRightLeft,
    ChevronRight
} from 'lucide-react';

const ClaimsManagement = () => {
    const [claims, setClaims] = React.useState([]);
    const [stats, setStats] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    const fetchData = async () => {
        try {
            const claimsRes = await fetch('http://127.0.0.1:8080/api/claims');
            const claimsData = await claimsRes.json();
            setClaims(Array.isArray(claimsData) ? claimsData : []);

            const statsRes = await fetch('http://127.0.0.1:8080/api/claims/stats');
            const statsData = await statsRes.json();
            setStats(statsData);

            setLoading(false);
        } catch (err) {
            console.error('Error fetching claims data:', err);
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <div className="p-20 text-center font-bold text-slate-400">Loading Claims Pipeline...</div>;

    return (
        <div className="space-y-6">
            {/* Pipeline Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold text-slate-800">Claims Pipeline</h3>
                    <p className="text-sm text-slate-500">Manage and track medical claims through the revenue lifecycle.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all">
                        <FileSpreadsheet size={18} />
                        <span>Import Claims</span>
                    </button>
                    <button className="btn-primary">
                        <Plus size={18} />
                        <span>Create New Claim</span>
                    </button>
                </div>
            </div>

            {/* Pipeline Visualizer */}
            <div className="grid grid-cols-5 gap-4">
                <PipelineStep label="Draft" count={stats?.['Draft']?.count ?? 0} amount={stats?.['Draft']?.amount ?? '$0'} active={false} />
                <PipelineStep label="Ready to Submit" count={stats?.['Ready to Submit']?.count ?? 0} amount={stats?.['Ready to Submit']?.amount ?? '$0'} active={true} />
                <PipelineStep label="Submitted" count={stats?.['Submitted']?.count ?? 0} amount={stats?.['Submitted']?.amount ?? '$0'} active={false} />
                <PipelineStep label="Payer Review" count={stats?.['Payer Review']?.count ?? 0} amount={stats?.['Payer Review']?.amount ?? '$0'} active={false} />
                <PipelineStep label="Finalized" count={stats?.['Finalized']?.count ?? 0} amount={stats?.['Finalized']?.amount ?? '$0'} active={false} />
            </div>

            {/* Filter Bar */}
            <div className="card py-3 flex items-center justify-between border-slate-100">
                <div className="flex items-center gap-4 flex-1 max-w-2xl px-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Filter by Claim ID, Patient, or Payer..."
                            className="w-full pl-9 pr-4 py-1.5 bg-slate-50/50 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-medical-400"
                        />
                    </div>
                    <button className="px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 flex items-center gap-2 hover:bg-slate-50">
                        <Filter size={14} />
                        <span>Filters</span>
                    </button>
                </div>
            </div>

            {/* Claims Table */}
            <div className="card p-0 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-wider bg-slate-50/30">
                            <th className="px-6 py-4">Claim Details</th>
                            <th className="px-6 py-4">Payer</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4 text-center">AI Risk Score</th>
                            <th className="px-6 py-4">Rev. Impact</th>
                            <th className="px-6 py-4">Current Status</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {!Array.isArray(claims) || claims.length === 0 ? (
                            <tr><td colSpan="7" className="p-10 text-center text-slate-400">{!Array.isArray(claims) ? 'Error loading claims data.' : 'No active claims found.'}</td></tr>
                        ) : claims.map((claim) => (
                            <tr key={claim?.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-semibold text-slate-800">{claim?.id}</div>
                                    <div className="text-xs text-slate-500">{claim?.patient}</div>
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-700">{claim?.payer}</td>
                                <td className="px-6 py-4 font-bold text-slate-900">{claim?.amount}</td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${claim.risk === 'Low' ? 'bg-emerald-500 w-1/4' : claim.risk === 'Medium' ? 'bg-amber-500 w-2/4' : 'bg-rose-500 w-3/4'}`}
                                            ></div>
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{claim.risk} Risk</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${(claim.impact || '').startsWith('+') ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                                        {claim.impact || '$0'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                                        <div className={`w-1.5 h-1.5 rounded-full ${claim.status === 'Draft' ? 'bg-slate-400' : 'bg-blue-500'}`}></div>
                                        {claim.status || 'Unknown'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-1.5 hover:bg-white border hover:border-slate-200 rounded text-slate-400">
                                        <ChevronRight size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* AI Automation Info */}
            <div className="card border-l-4 border-l-it-medical-500 grid grid-cols-3 gap-8 items-center bg-gradient-to-r from-medical-50/30 to-white">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-medical-600">
                        <BrainCircuit />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Optimization Active</p>
                        <h5 className="font-bold text-slate-800">Pre-Submission Validation</h5>
                    </div>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-black text-medical-800">100%</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scanning Coverage</p>
                </div>
                <div className="flex justify-end">
                    <button className="flex items-center gap-2 text-sm font-bold text-medical-800 hover:gap-3 transition-all">
                        <span>View Rule Engine</span>
                        <ArrowRightLeft size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const PipelineStep = ({ label, count, amount, active }) => (
    <div className={`p-4 rounded-xl border ${active ? 'bg-medical-800 text-white border-medical-800 shadow-lg scale-105 z-10' : 'bg-white text-slate-600 border-slate-200'} transition-all`}>
        <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-1 ${active ? 'text-blue-200' : 'text-slate-400'}`}>{label}</p>
        <div className="flex items-end justify-between">
            <h4 className="text-xl font-black">{count}</h4>
            <p className={`text-xs font-bold ${active ? 'text-blue-100' : 'text-slate-500'}`}>{amount}</p>
        </div>
    </div>
);

export default ClaimsManagement;
