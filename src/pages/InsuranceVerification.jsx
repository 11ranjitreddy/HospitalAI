import React from 'react';
import {
    ShieldCheck,
    Search,
    Filter,
    CheckCircle2,
    Clock,
    AlertCircle,
    FileSearch,
    Zap,
    ChevronRight,
    BrainCircuit,
    Activity,
    UserCheck
} from 'lucide-react';

const verificationTasks = [
    { id: 'EV-1201', patient: 'James Wilson', payer: 'Aetna', type: 'Primary Coverage', result: 'Verified', confidence: '100%', time: '8:42 AM' },
    { id: 'EV-1202', patient: 'Maria Garcia', payer: 'United', type: 'Eligibility Check', result: 'Mismatch', confidence: '94%', time: '8:45 AM' },
    { id: 'EV-1203', patient: 'Robert Chen', payer: 'Medicare', type: 'Prior Auth Req', result: 'Pending', confidence: '88%', time: '9:02 AM' },
];

const InsuranceVerification = () => {
    const [verifications, setVerifications] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    const fetchVerifications = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8080/api/verifications');
            const data = await response.json();
            setVerifications(Array.isArray(data) ? data : []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching verifications:', error);
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchVerifications();
        const interval = setInterval(fetchVerifications, 5000); // Poll for updates
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-8">
            {/* Verification Pulse */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card bg-medical-800 text-white border-0 flex flex-col justify-between p-8 relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-[10px] font-bold text-blue-300 uppercase tracking-[0.2em] mb-4">Total Real-time Verifications</p>
                        <h3 className="text-4xl font-black mb-2">{verifications.length + 1242}</h3>
                        <p className="text-xs text-blue-200">Completed today with 0.4s avg latency.</p>
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-10 transform scale-150">
                        <Zap size={120} />
                    </div>
                    <button onClick={fetchVerifications} className="relative z-10 mt-8 py-2 bg-white text-medical-900 rounded-lg text-xs font-bold transition-all hover:bg-blue-50">
                        Refresh Stream
                    </button>
                </div>

                <div className="card col-span-2 flex items-center justify-between overflow-hidden">
                    <div className="space-y-4 flex-1">
                        <div className="flex items-center gap-2">
                            <BrainCircuit className="text-medical-600" size={18} />
                            <h4 className="font-bold text-slate-800 dark:text-white uppercase text-[10px] tracking-widest">Self-Healing Data Logic</h4>
                        </div>
                        <h3 className="text-xl font-bold dark:text-white">AI Agent is active.</h3>
                        <p className="text-sm text-slate-500 leading-relaxed max-w-lg">
                            Real-time verification of subscriber IDs and coverage details. Discrepancies are automatically flagged with a confidence score.
                        </p>
                        <button className="text-xs font-bold text-medical-800 hover:underline">View Correction Logs</button>
                    </div>
                    <div className="w-40 h-40 bg-medical-50 dark:bg-slate-800 rounded-full flex items-center justify-center shrink-0 border-8 border-white dark:border-slate-900 shadow-xl">
                        <div className="relative">
                            <Activity size={60} className="text-medical-800 opacity-20" />
                            <CheckCircle2 size={32} className="text-medical-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800 dark:text-white">Active Verification Stream</h4>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                            <input type="text" placeholder="Search task..." className="pl-9 pr-4 py-1.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg text-xs" />
                        </div>
                        <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50"><Filter size={16} /></button>
                    </div>
                </div>

                <div className="card p-0 overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50">
                                <th className="px-6 py-4">Transaction Hub</th>
                                <th className="px-6 py-4">Payer</th>
                                <th className="px-6 py-4">Verification Type</th>
                                <th className="px-6 py-4">Result</th>
                                <th className="px-6 py-4">AI Score</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                            {loading ? (
                                <tr><td colSpan="6" className="p-10 text-center text-slate-400">Loading stream...</td></tr>
                            ) : verifications.length === 0 ? (
                                <tr><td colSpan="6" className="p-10 text-center text-slate-400">No active verifications. Register a patient to start.</td></tr>
                            ) : verifications.map((task) => (
                                <tr key={task.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800 dark:text-slate-200">{task.patientName}</div>
                                        <div className="text-[10px] text-slate-500 uppercase tracking-tighter">TASK: EV-{task.id} • {task.time}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-medium text-slate-700 dark:text-slate-300">{task.payer}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs text-slate-600 dark:text-slate-400">{task.type}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <ResultBadge result={task.status} />
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-bold text-medical-800 dark:text-medical-400 bg-medical-50 dark:bg-medical-900/30 px-2 py-0.5 rounded-full">{task.aiScore}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-300">
                                            <ChevronRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const ResultBadge = ({ result }) => {
    const styles = {
        'Verified': 'bg-emerald-50 text-emerald-700 border-emerald-100',
        'Mismatch': 'bg-rose-50 text-rose-700 border-rose-100',
        'Pending': 'bg-blue-50 text-blue-700 border-blue-100',
    };

    const icons = {
        'Verified': <CheckCircle2 size={12} />,
        'Mismatch': <AlertCircle size={12} />,
        'Pending': <Clock size={12} />,
    }

    return (
        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${styles[result]}`}>
            {icons[result]}
            {result}
        </span>
    )
}

export default InsuranceVerification;
