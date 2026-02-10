import React from 'react';
import {
    CircleDollarSign,
    Search,
    Filter,
    CheckCircle2,
    Clock,
    AlertCircle,
    FileText,
    Zap,
    ChevronRight,
    TrendingUp,
    CreditCard,
    Building2,
    ArrowRightLeft
} from 'lucide-react';

const postings = [
    { id: 'POST-4910', patient: 'James Wilson', payer: 'Aetna', expected: '$450.00', received: '$450.00', status: 'Reconciled' },
    { id: 'POST-4911', patient: 'Maria Garcia', payer: 'Medicare', expected: '$1,200.00', received: '$980.00', status: 'Underpaid' },
    { id: 'POST-4912', patient: 'Robert Chen', payer: 'Cigna', expected: '$840.00', received: '$0.00', status: 'Pending' },
];

const PaymentPosting = () => {
    return (
        <div className="space-y-8">
            {/* Financial Health Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card flex flex-col justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Unapplied Cash</p>
                    <h4 className="text-2xl font-black text-slate-800 dark:text-white">$12,480</h4>
                    <div className="mt-4 flex items-center gap-1 text-emerald-600 text-[10px] font-bold">
                        <TrendingUp size={12} /> -14% REDUCTION
                    </div>
                </div>
                <div className="card flex flex-col justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Auto-Post Success</p>
                    <h4 className="text-2xl font-black text-slate-800 dark:text-white">96.4%</h4>
                    <div className="mt-4 flex items-center gap-1 text-emerald-600 text-[10px] font-bold uppercase tracking-tighter">
                        AI Handling: 100%
                    </div>
                </div>
                <div className="card flex flex-col justify-between">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Pending ERA</p>
                    <h4 className="text-2xl font-black text-slate-800 dark:text-white">412<span className="text-xs text-slate-400 ml-1">docs</span></h4>
                    <div className="mt-4 flex h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="w-4/5 h-full bg-medical-600"></div>
                    </div>
                </div>
                <div className="card flex flex-col justify-between bg-medical-900 border-0 text-white">
                    <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest mb-1">Expected Recovery</p>
                    <h4 className="text-2xl font-black">$45,210</h4>
                    <button className="mt-4 text-[10px] font-black uppercase text-blue-200 hover:text-white text-left tracking-widest">Post All Batches</button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Underpayment Alerts */}
                <div className="xl:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-800 dark:text-white">Recent Payment Transactions</h4>
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                <input type="text" placeholder="Search postings..." className="pl-9 pr-4 py-1.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg text-xs" />
                            </div>
                        </div>
                    </div>

                    <div className="card p-0 overflow-hidden shadow-sm">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                                    <th className="px-6 py-4">Transaction Details</th>
                                    <th className="px-6 py-4">Expected</th>
                                    <th className="px-6 py-4">Received</th>
                                    <th className="px-6 py-4">Variance</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                                {postings.map((post) => {
                                    const variance = (parseFloat(post.received.replace('$', '').replace(',', '')) - parseFloat(post.expected.replace('$', '').replace(',', ''))).toFixed(2);
                                    const isNegative = parseFloat(variance) < 0;

                                    return (
                                        <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-slate-800 dark:text-slate-200">{post.patient}</div>
                                                <div className="text-[10px] text-slate-500 uppercase tracking-tighter">{post.id} • {post.payer}</div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-400">{post.expected}</td>
                                            <td className="px-6 py-4 font-black text-slate-800 dark:text-white">{post.received}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-bold ${isNegative ? 'text-rose-600' : parseFloat(variance) === 0 ? 'text-slate-400' : 'text-emerald-600'}`}>
                                                    {isNegative ? '' : '+'}{variance === '0.00' ? '-' : `$${variance}`}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <PostingStatus status={post.status} />
                                            </td>
                                            <td className="px-6 py-4">
                                                <button className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-300">
                                                    <ChevronRight size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* EOB Documents Widget */}
                <div className="space-y-6">
                    <div className="card h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <FileText className="text-medical-600" size={24} />
                            <h4 className="font-bold">Managed EOB Batch</h4>
                        </div>
                        <div className="space-y-3 flex-1">
                            <DocumentRow name="Aetna_ERA_Batch_992.pdf" size="2.4 MB" date="Today" />
                            <DocumentRow name="Medicare_Remit_835.xml" size="1.1 MB" date="Yesterday" />
                            <DocumentRow name="Cigna_Check_Scan_01.jpg" size="4.8 MB" date="Feb 12" />
                        </div>
                        <div className="mt-8 p-4 bg-medical-50 dark:bg-medical-900/20 rounded-xl border border-medical-100 dark:border-medical-800">
                            <div className="flex items-center gap-2 mb-2">
                                <Zap className="text-medical-800" size={16} />
                                <span className="text-xs font-bold text-medical-800">AI Auto-Posting</span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-widest font-bold">
                                System is matching 835 files to open AR. 94% match rate detected.
                            </p>
                        </div>
                        <button className="btn-primary w-full mt-6 py-3">Open Full Recon Workspace</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DocumentRow = ({ name, size, date }) => (
    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-transparent hover:border-medical-100 transition-all cursor-pointer group">
        <div className="flex items-center gap-3 truncate">
            <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center text-slate-400 group-hover:text-medical-800 transition-all">
                <FileText size={16} />
            </div>
            <div className="truncate">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{size} • {date}</p>
            </div>
        </div>
        <ChevronRight size={14} className="text-slate-300" />
    </div>
);

const PostingStatus = ({ status }) => {
    const styles = {
        'Reconciled': 'bg-emerald-50 text-emerald-700 border-emerald-100',
        'Underpaid': 'bg-rose-50 text-rose-700 border-rose-100',
        'Pending': 'bg-blue-50 text-blue-700 border-blue-100',
    };

    return (
        <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${styles[status]}`}>
            {status}
        </span>
    );
};

export default PaymentPosting;
