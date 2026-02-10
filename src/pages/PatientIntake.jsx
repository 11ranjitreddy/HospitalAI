import React from 'react';
import {
    Search,
    Filter,
    Plus,
    MoreHorizontal,
    CheckCircle2,
    XCircle,
    Clock,
    AlertTriangle,
    FileUp,
    ShieldCheck
} from 'lucide-react';

const patients = [
    { id: '1', name: 'James Wilson', dob: '1978-05-12', insurance: 'Blue Cross Blue Shield', status: 'Verified', aiHealth: 'Healthy', lastVisit: '2024-02-08' },
    { id: '2', name: 'Maria Garcia', dob: '1992-11-23', insurance: 'Aetna', status: 'Pending Auth', aiHealth: 'Attention', lastVisit: '2024-02-09' },
    { id: '3', name: 'Robert Chen', dob: '1985-04-30', insurance: 'Medicare', status: 'Verified', aiHealth: 'Healthy', lastVisit: '2024-02-01' },
    { id: '4', name: 'Sarah Johnson', dob: '1964-08-15', insurance: 'UnitedHealthcare', status: 'Error', aiHealth: 'Critical', lastVisit: '2024-02-10' },
    { id: '5', name: 'Linda Thompson', dob: '1980-02-28', insurance: 'Cigna', status: 'Verified', aiHealth: 'Healthy', lastVisit: '2024-01-25' },
];

const PatientIntake = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-800">Patient Intake Management</h3>
                <button className="btn-primary">
                    <Plus size={18} />
                    <span>New Patient Registration</span>
                </button>
            </div>

            <div className="card p-0 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative max-w-xs w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search patient name or ID..."
                                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-200"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-white transition-all">
                            <Filter size={16} />
                            <span>Filters</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-widest mr-2">Quick Actions:</span>
                        <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded text-xs font-bold text-slate-600">Bulk Verification</button>
                        <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded text-xs font-bold text-slate-600">Export All</button>
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-100 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                            <th className="px-6 py-4">Patient Name & ID</th>
                            <th className="px-6 py-4">Insurance Provider</th>
                            <th className="px-6 py-4">Verification Status</th>
                            <th className="px-6 py-4">AI Data Integrity</th>
                            <th className="px-6 py-4">Last Visit</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {patients.map((patient) => (
                            <tr key={patient.id} className="hover:bg-slate-50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-semibold text-slate-800">{patient.name}</p>
                                        <p className="text-xs text-slate-500">ID: PT-00{patient.id} • DOB: {patient.dob}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center shrink-0">
                                            <ShieldCheck size={14} className="text-medical-600" />
                                        </div>
                                        <span className="text-slate-700 font-medium">{patient.insurance}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={patient.status} />
                                </td>
                                <td className="px-6 py-4">
                                    <AIHealthBadge status={patient.aiHealth} />
                                </td>
                                <td className="px-6 py-4 text-slate-500 font-medium">
                                    {patient.lastVisit}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1.5 hover:bg-white border border-transparent hover:border-slate-200 rounded-md text-slate-400 hover:text-medical-800" title="Upload Documents">
                                            <FileUp size={16} />
                                        </button>
                                        <button className="p-1.5 hover:bg-white border border-transparent hover:border-slate-200 rounded-md text-slate-400 hover:text-medical-800" title="More Actions">
                                            <MoreHorizontal size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-xs text-slate-400 font-medium">Showing 5 of 1,248 patients</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-slate-200 rounded text-xs font-bold text-slate-400 cursor-not-allowed">Previous</button>
                        <button className="px-3 py-1 border border-slate-200 rounded text-xs font-bold text-medical-800 hover:bg-white">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }) => {
    const styles = {
        'Verified': 'bg-emerald-50 text-emerald-700 border-emerald-100',
        'Pending Auth': 'bg-amber-50 text-amber-700 border-amber-100',
        'Error': 'bg-rose-50 text-rose-700 border-rose-100',
    };

    const icons = {
        'Verified': <CheckCircle2 size={12} />,
        'Pending Auth': <Clock size={12} />,
        'Error': <AlertTriangle size={12} />,
    }

    return (
        <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider w-fit ${styles[status]}`}>
            {icons[status]}
            {status}
        </span>
    );
};

const AIHealthBadge = ({ status }) => {
    const styles = {
        'Healthy': 'bg-emerald-500',
        'Attention': 'bg-amber-500',
        'Critical': 'bg-rose-500',
    };

    return (
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${styles[status]} shadow-sm`}></div>
            <span className="text-xs font-semibold text-slate-700">{status}</span>
        </div>
    );
}

export default PatientIntake;
