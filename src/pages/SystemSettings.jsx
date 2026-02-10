import React from 'react';
import {
    Settings,
    User,
    Bell,
    Lock,
    ShieldCheck,
    Database,
    Cloud,
    Smartphone,
    ChevronRight,
    Zap,
    Globe
} from 'lucide-react';

const SystemSettings = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="card p-0 overflow-hidden">
                <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                            <User size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800 dark:text-white">Admin Profile</h4>
                            <p className="text-xs text-slate-500">Dr. Sarah Mitchell (System Administrator)</p>
                        </div>
                    </div>
                    <button className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all">Edit Profile</button>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    <SettingsItem
                        icon={Bell}
                        label="Notification Preferences"
                        desc="Configure alerts for denials, daily reports, and high-risk flags."
                    />
                    <SettingsItem
                        icon={Lock}
                        label="Security & Privacy"
                        desc="Two-factor authentication, session management, and audit trailing."
                    />
                    <SettingsItem
                        icon={Zap}
                        label="AI Agent Tuning"
                        desc="Adjust confidence thresholds and autonomous action limits."
                    />
                    <SettingsItem
                        icon={Database}
                        label="Data Connectivity"
                        desc="Manage HIE, clearinghouse, and payer gateway integrations."
                    />
                    <SettingsItem
                        icon={Globe}
                        label="Regional Policy Settings"
                        desc="Local medical policies and state-specific billing requirements."
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card border-l-4 border-l-medical-800">
                    <div className="flex items-center gap-3 mb-4">
                        <Cloud className="text-medical-600" size={20} />
                        <h5 className="font-bold text-slate-800 dark:text-white">Cloud Instance Status</h5>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Region</span>
                            <span className="font-bold">US-East-1 (Primary)</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Latency</span>
                            <span className="font-bold text-emerald-600">12ms</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Backup</span>
                            <span className="font-bold">Scheduled (3:00 AM)</span>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center gap-3 mb-4">
                        <ShieldCheck className="text-emerald-500" size={20} />
                        <h5 className="font-bold text-slate-800 dark:text-white">Environment Mode</h5>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center justify-between border border-transparent hover:border-medical-100 transition-all">
                        <span className="text-xs font-bold text-slate-600 uppercase">Production</span>
                        <div className="w-10 h-5 bg-emerald-500 rounded-full relative cursor-pointer">
                            <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-4 leading-relaxed">
                        System is currently in **LIVE** production mode. All AI Agent actions impact real revenue data.
                    </p>
                </div>
            </div>
        </div>
    );
};

const SettingsItem = ({ icon: Icon, label, desc }) => (
    <div className="p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer">
        <div className="flex items-center gap-5">
            <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-medical-800 transition-all flex items-center justify-center border border-slate-100 dark:border-slate-800">
                <Icon size={18} />
            </div>
            <div>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{label}</p>
                <p className="text-xs text-slate-500">{desc}</p>
            </div>
        </div>
        <ChevronRight size={16} className="text-slate-300 group-hover:text-medical-800 group-hover:translate-x-1 transition-all" />
    </div>
);

export default SystemSettings;
