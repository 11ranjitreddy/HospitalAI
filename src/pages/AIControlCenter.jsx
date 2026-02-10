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
    ChevronRight,
    Sparkles,
    Command,
    Activity,
    History,
    ShieldAlert,
    Zap,
    Play,
    Pause,
    RefreshCw
} from 'lucide-react';

const agents = [
    { id: '1', name: 'Intake Agent', description: 'Validates patient data and identity', status: 'Active', tasks: 124, efficiency: '99.2%', icon: Users },
    { id: '2', name: 'Coding Agent', description: 'Predicts ICD-10/CPT from notes', status: 'Learning', tasks: 45, efficiency: '94.5%', icon: BrainCircuit },
    { id: '3', name: 'Claim Agent', description: 'Optimizes claim submission strategy', status: 'Active', tasks: 210, efficiency: '98.8%', icon: FileText },
    { id: '4', name: 'Denial Agent', description: 'Predicts and prevents denials', status: 'Alert', tasks: 15, efficiency: '88.2%', icon: AlertCircle },
];

const AIControlCenter = () => {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold text-slate-800">AI Agents Control Center</h3>
                    <p className="text-sm text-slate-500">Orchestrate and monitor autonomous RCM agents.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all">
                        <History size={18} />
                        <span>Audit Logs</span>
                    </button>
                    <button className="btn-primary">
                        <Zap size={18} />
                        <span>Deploy New Agent</span>
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-4 gap-6">
                <AgentStat label="Active Agents" value="8" sub="Global deployment" />
                <AgentStat label="Decisions / Hour" value="1,240" sub="+12% since 8 AM" />
                <AgentStat label="Avg. Confidence" value="96.4%" sub="Above threshold" />
                <AgentStat label="Human Overrides" value="2" sub="Last 24 hours" />
            </div>

            {/* Agents Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {agents.map((agent) => (
                    <AgentCard key={agent.id} agent={agent} />
                ))}
            </div>

            {/* Real-time Decision Log */}
            <div className="card p-0">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Activity className="text-medical-600" />
                        <h4 className="font-bold text-slate-800">Live Decision Stream</h4>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Feed</span>
                    </div>
                </div>
                <div className="divide-y divide-slate-100">
                    <DecisionItem
                        agent="Coding Agent"
                        action="Assigned ICD-10 M17.11"
                        target="Claim #8291"
                        confidence="98%"
                        time="Just now"
                    />
                    <DecisionItem
                        agent="Denial Agent"
                        action="Flagged for missing Auth"
                        target="Claim #8295"
                        confidence="92%"
                        time="2m ago"
                        alert
                    />
                    <DecisionItem
                        agent="Intake Agent"
                        action="Verified Insurance ID"
                        target="Patient: J. Wilson"
                        confidence="100%"
                        time="5m ago"
                    />
                </div>
            </div>
        </div>
    );
};

const AgentCard = ({ agent }) => (
    <div className="card hover:border-medical-300 transition-all group cursor-pointer">
        <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-medical-50 text-medical-700 rounded-xl flex items-center justify-center group-hover:bg-medical-800 group-hover:text-white transition-all">
                <agent.icon size={24} />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${agent.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    agent.status === 'Learning' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                        'bg-rose-50 text-rose-700 border-rose-100'
                }`}>
                {agent.status}
            </span>
        </div>
        <h4 className="font-extrabold text-slate-800 mb-1">{agent.name}</h4>
        <p className="text-xs text-slate-500 mb-6 min-h-[32px]">{agent.description}</p>

        <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-4 mb-6">
            <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tasks</p>
                <p className="font-bold text-slate-800">{agent.tasks}</p>
            </div>
            <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Efficiency</p>
                <p className="font-bold text-slate-800">{agent.efficiency}</p>
            </div>
        </div>

        <div className="flex gap-2">
            <button className="flex-1 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 flex items-center justify-center gap-2">
                <Play size={12} fill="currentColor" />
                Config
            </button>
            <button className="p-2 bg-medical-50 text-medical-800 rounded-lg hover:bg-medical-100">
                <RefreshCw size={14} />
            </button>
        </div>
    </div>
);

const AgentStat = ({ label, value, sub }) => (
    <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-xl border border-slate-800">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">{label}</p>
        <p className="text-2xl font-black mb-1">{value}</p>
        <p className="text-[10px] text-slate-400 font-medium">{sub}</p>
    </div>
);

const DecisionItem = ({ agent, action, target, confidence, time, alert }) => (
    <div className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-all">
        <div className="flex items-center gap-4">
            <div className={`w-1.5 h-1.5 rounded-full ${alert ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]' : 'bg-slate-300'}`}></div>
            <div>
                <p className="text-sm font-bold text-slate-800">{action}</p>
                <p className="text-xs text-slate-500">{agent} • {target}</p>
            </div>
        </div>
        <div className="flex items-center gap-6">
            <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Confidence</p>
                <p className={`text-sm font-black ${parseInt(confidence) > 95 ? 'text-emerald-600' : 'text-amber-600'}`}>{confidence}</p>
            </div>
            <span className="text-xs font-bold text-slate-300 w-20 text-right">{time}</span>
        </div>
    </div>
);

import { Users, FileText } from 'lucide-react';

export default AIControlCenter;
