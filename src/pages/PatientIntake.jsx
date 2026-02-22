import React, { useState, useEffect } from 'react';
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
    ShieldCheck,
    X
} from 'lucide-react';

const PatientIntake = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newPatient, setNewPatient] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        insuranceProvider: '',
        dateOfBirth: ''
    });

    const [connectionStatus, setConnectionStatus] = useState('Checking...');
    const API_URL = 'http://127.0.0.1:8080/api/patients';

    const checkConnection = async () => {
        try {
            setConnectionStatus('Probing...');
            const response = await fetch(API_URL, { method: 'GET' });
            if (response.ok) {
                setConnectionStatus('Online');
            } else {
                setConnectionStatus('Error ' + response.status);
            }
        } catch (error) {
            setConnectionStatus('Offline');
            console.error('Connection test failed:', error);
        }
    };

    const fetchPatients = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setPatients(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching patients:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPatients();
        checkConnection();
    }, []);

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...newPatient,
                    status: 'Pending Auth',
                    aiHealthStatus: 'Attention',
                    lastVisit: new Date().toISOString().split('T')[0]
                })
            });
            if (response.ok) {
                const createdPatient = await response.json();

                // Trigger AI Insurance Verification automatically
                fetch('http://127.0.0.1:8080/api/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        patientId: createdPatient.id,
                        payer: createdPatient.insuranceProvider || 'Self-Pay',
                        type: 'Primary Eligibility'
                    })
                }).catch(err => console.error('Insurance trigger failed:', err));

                alert('Patient Registered Successfully! AI Insurance Verification started.');
                setShowModal(false);
                fetchPatients();
                setNewPatient({ firstName: '', lastName: '', email: '', phoneNumber: '', insuranceProvider: '', dateOfBirth: '' });
            } else {
                const errorData = await response.json().catch(() => ({}));
                alert('Registration Failed: ' + (errorData.message || response.statusText));
            }
        } catch (error) {
            console.error('Error registering patient:', error);
            alert('Error connecting to server (' + error.message + '). Please ensure Patient Service is running.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${connectionStatus === 'Online' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Connection: {connectionStatus}</span>
                    </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Patient Intake Management</h3>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn-primary"
                >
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
                        {loading ? (
                            <tr><td colSpan="6" className="p-10 text-center text-slate-400">Loading patients...</td></tr>
                        ) : patients.length === 0 ? (
                            <tr><td colSpan="6" className="p-10 text-center text-slate-400">No patients found. Create one.</td></tr>
                        ) : patients.map((patient) => (
                            <tr key={patient.id} className="hover:bg-slate-50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-semibold text-slate-800">{patient.firstName} {patient.lastName}</p>
                                        <p className="text-xs text-slate-500">ID: PT-00{patient.id} • {patient.email}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center shrink-0">
                                            <ShieldCheck size={14} className="text-medical-600" />
                                        </div>
                                        <span className="text-slate-700 font-medium">{patient?.insuranceProvider || patient?.insurance_provider || 'Self-Pay'}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={patient?.status || 'Verified'} />
                                </td>
                                <td className="px-6 py-4">
                                    <AIHealthBadge status={patient?.aiHealthStatus || patient?.ai_health_status || 'Healthy'} />
                                </td>
                                <td className="px-6 py-4 text-slate-500 font-medium">
                                    {patient?.lastVisit || patient?.last_visit || 'N/A'}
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
            </div>

            {/* Registration Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <h4 className="font-bold text-slate-800">New Patient Registration</h4>
                            <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleRegister} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase">First Name</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-medical-200 outline-none"
                                        value={newPatient.firstName}
                                        onChange={(e) => setNewPatient({ ...newPatient, firstName: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Last Name</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-medical-200 outline-none"
                                        value={newPatient.lastName}
                                        onChange={(e) => setNewPatient({ ...newPatient, lastName: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-medical-200 outline-none"
                                    value={newPatient.email}
                                    onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Insurance Provider</label>
                                    <select
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-medical-200 outline-none bg-white"
                                        value={newPatient.insuranceProvider}
                                        onChange={(e) => setNewPatient({ ...newPatient, insuranceProvider: e.target.value })}
                                    >
                                        <option value="">Select Insurer</option>
                                        <option value="Blue Cross Blue Shield">Blue Cross Blue Shield</option>
                                        <option value="Aetna">Aetna</option>
                                        <option value="Medicare">Medicare</option>
                                        <option value="UnitedHealthcare">UnitedHealthcare</option>
                                        <option value="Cigna">Cigna</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Date of Birth</label>
                                    <input
                                        required
                                        type="date"
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-medical-200 outline-none"
                                        value={newPatient.dateOfBirth}
                                        onChange={(e) => setNewPatient({ ...newPatient, dateOfBirth: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 px-4 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
                                <button type="submit" className="flex-1 py-2 px-4 bg-medical-800 text-white rounded-lg text-sm font-bold hover:bg-medical-900 shadow-lg shadow-medical-200/50">Complete Registration</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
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
