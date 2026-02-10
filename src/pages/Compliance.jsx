import React, { useState } from 'react';
import {
    ShieldCheck,
    Lock,
    FileText,
    History,
    UserCheck,
    AlertCircle,
    CheckCircle2,
    ChevronRight,
    Eye,
    EyeOff,
    Search,
    Zap,
    Briefcase
} from 'lucide-react';

const auditLogs = [
    { id: 'LOG-001', user: 'Dr. Mitchell', action: 'Access Patient Record', resource: 'James Wilson', result: 'Success', timestamp: '2m ago' },
    { id: 'LOG-002', user: 'System Bot', action: 'Mask Sensitive Data', resource: 'EOB #8291', result: 'Success', timestamp: '5m ago' },
    { id: 'LOG-003', user: 'Unknown IP', action: 'Login Attempt', resource: 'Admin Gateway', result: 'Blocked', timestamp: '12m ago' },
];

const Compliance = () => {
    const [dataMasked, setDataMasked] = useState(true);

    return (
        <div className="space-y-8">
            {/* Compliance Health Score */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ComplianceStat label="HIPAA Compliance" value="99.9%" healthy />
                <ComplianceStat label="Audit Log Integrity" value="Verified" healthy />
                <ComplianceStat label="Encryption Level" value="AES-256" healthy />
                <ComplianceStat label="Security Threats" value="0 Active" healthy />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* RBAC Controls */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-800 dark:text-white">Role-Based Access Control (RBAC)</h4>
                        <button className="btn-primary flex items-center gap-2">
                            <UserCheck size={16} /> Manage Access
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <RoleCard name="Full Administrator" users={2} permissions="All Access" active />
                        <RoleCard name="Medical Coder" users={12} permissions="Read/Write Records" />
                        <RoleCard name="Billing Specialist" users={8} permissions="Financial Data Only" />
                        <RoleCard name="View Only" users={4} permissions="Restricted Read" />
                    </div>

                    {/* Audit Logs */}
                    <div className="card p-0">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <History size={20} className="text-medical-600" />
                                <h4 className="font-bold">HIPAA Audit Trail</h4>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                <input type="text" placeholder="Search logs..." className="pl-9 pr-4 py-1 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 rounded-lg text-xs" />
                            </div>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {auditLogs.map((log) => (
                                <div key={log.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${log.result === 'Success' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                            {log.result === 'Success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{log.action}</p>
                                            <p className="text-xs text-slate-500">{log.user} • {log.resource}</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">{log.timestamp}</span>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 text-center border-t border-slate-100 dark:border-slate-800">
                            <button className="text-[10px] font-bold text-medical-800 uppercase tracking-widest hover:underline">Download Detailed Export for CMS</button>
                        </div>
                    </div>
                </div>

                {/* Data Security & Masking */}
                <div className="space-y-6">
                    <div className="card bg-medical-900 text-white border-0">
                        <div className="flex items-center gap-3 mb-6">
                            <Lock className="text-blue-300" size={24} />
                            <h4 className="font-bold">Real-time Data Masking</h4>
                        </div>
                        <div className="p-4 bg-white/10 rounded-xl space-y-4 mb-8">
                            <div className="flex justify-between items-center">
                                <span className="text-xs font-bold text-blue-200">Patient SSN</span>
                                <span className="font-mono text-xs">{dataMasked ? 'XXX-XX-XXXX' : '123-45-6789'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs font-bold text-blue-200">Date of Birth</span>
                                <span className="font-mono text-xs">{dataMasked ? 'XX/XX/1984' : '05/12/1984'}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => setDataMasked(!dataMasked)}
                            className="w-full py-3 bg-white text-medical-900 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-50 transition-all text-sm"
                        >
                            {dataMasked ? <Eye size={18} /> : <EyeOff size={18} />}
                            {dataMasked ? 'Reveal Data (SUDO)' : 'Confirm Masking'}
                        </button>
                    </div>

                    <div className="card space-y-6 border-medical-100">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="text-emerald-500" size={20} />
                            <h4 className="font-bold text-slate-800">Compliance Status</h4>
                        </div>
                        <div className="space-y-3">
                            <ComplianceCheck label="SOC 2 Type II" active />
                            <ComplianceCheck label="HIPAA Business Associate" active />
                            <ComplianceCheck label="HITRUST CSF" active />
                            <ComplianceCheck label="ISO 27001" active />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RoleCard = ({ name, users, permissions, active }) => (
    <div className={`p-4 rounded-xl border ${active ? 'bg-medical-50 border-medical-200' : 'bg-white border-slate-100'} hover:border-medical-200 transition-all cursor-pointer group`}>
        <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${active ? 'bg-medical-800 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-medical-100 group-hover:text-medical-800 transition-all'}`}>
                <Briefcase size={20} />
            </div>
            <div>
                <h5 className="font-bold text-sm text-slate-800">{name}</h5>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{users} Users Assigned</p>
            </div>
        </div>
        <p className="text-xs text-slate-500 font-medium">{permissions}</p>
        <div className="mt-4 flex justify-end">
            <button className="text-[10px] font-black text-medical-800 hover:underline">EDIT POLICIES</button>
        </div>
    </div>
);

const ComplianceStat = ({ label, value, healthy }) => (
    <div className="card flex flex-col items-center justify-center p-6 bg-slate-900 border-0 text-white group cursor-default">
        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-xl font-black mb-1">{value}</p>
        <div className="flex items-center gap-1.5 mt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span className="text-[9px] font-bold text-emerald-500 tracking-widest uppercase">Healthy</span>
        </div>
    </div>
);

const ComplianceCheck = ({ label, active }) => (
    <div className="flex items-center justify-between p-2">
        <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">{label}</span>
        {active ? <CheckCircle2 className="text-emerald-500" size={16} /> : <AlertCircle className="text-slate-200" size={16} />}
    </div>
);

export default Compliance;
