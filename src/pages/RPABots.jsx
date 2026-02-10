import React from 'react';
import {
    Bot,
    Activity,
    Clock,
    CheckCircle2,
    AlertCircle,
    Play,
    Pause,
    RefreshCw,
    Terminal,
    Zap,
    ArrowRightLeft,
    ChevronRight
} from 'lucide-react';

const bots = [
    { id: '1', name: 'Bot-Intake-01', task: 'Patient Registration', status: 'Running', successRate: '99.8%', runtime: '04:12:30', load: '65%' },
    { id: '2', name: 'Bot-Claims-04', task: 'Payer Submission', status: 'Running', successRate: '98.5%', runtime: '02:45:12', load: '82%' },
    { id: '3', name: 'Bot-Payment-02', task: 'EOB Reconciliation', status: 'Paused', successRate: '100%', runtime: '00:00:00', load: '0%' },
    { id: '4', name: 'Bot-Auth-09', task: 'Prior Authorization', status: 'Warning', successRate: '82.4%', runtime: '01:10:45', load: '95%' },
];

const RPABots = () => {
    return (
        <div className="space-y-8">
            {/* Real-time Status Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <LiveStat label="Total Automations" value="1,452" trend="+124" />
                <LiveStat label="Success Rate" value="98.2%" status="healthy" />
                <LiveStat label="Avg. Response Time" value="1.2s" status="fast" />
                <LiveStat label="Active Threads" value="24/32" status="optimal" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Active Bots List */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-800">Managed RPA Workforce</h4>
                        <div className="flex gap-2">
                            <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><RefreshCw size={16} className="text-slate-500" /></button>
                            <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
                                <Plus size={14} /> New Instance
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bots.map((bot) => (
                            <BotCard key={bot.id} bot={bot} />
                        ))}
                    </div>

                    {/* Automation Timeline */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-2 text-slate-800">
                                <Activity size={20} className="text-medical-600" />
                                <h4 className="font-bold">Throughput Timeline</h4>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded bg-medical-800"></div>
                                    <span className="text-xs font-medium text-slate-500">Success</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded bg-rose-400"></div>
                                    <span className="text-xs font-medium text-slate-500">Retry</span>
                                </div>
                            </div>
                        </div>
                        <div className="h-40 flex items-end gap-1.5 px-2">
                            {[40, 60, 45, 90, 80, 55, 70, 85, 95, 100, 85, 75, 60, 50, 65, 80, 90, 75, 65, 55, 60, 70, 85, 95, 100].map((h, i) => (
                                <div
                                    key={i}
                                    className="flex-1 bg-medical-800 rounded-t-sm hover:bg-medical-600 transition-all cursor-help relative group"
                                    style={{ height: `${h}%` }}
                                >
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {h * 2} tx / min
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
                            <span>08:00 AM</span>
                            <span>12:00 PM</span>
                            <span>04:00 PM</span>
                            <span>Now</span>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Operations Console */}
                <div className="space-y-6">
                    <div className="card bg-slate-900 border-0 p-0 overflow-hidden flex flex-col h-[600px]">
                        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Terminal size={18} className="text-emerald-500" />
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Logic Terminal</span>
                            </div>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                                <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                            </div>
                        </div>
                        <div className="flex-1 p-4 font-mono text-[11px] space-y-2 overflow-y-auto">
                            <p className="text-slate-500">[08:42:01] <span className="text-emerald-500">INIT</span> Thread-04 (Claims Submission)</p>
                            <p className="text-slate-500">[08:42:05] <span className="text-blue-400">AUTH</span> Payer Gateway: Medicare-01</p>
                            <p className="text-slate-500">[08:42:08] <span className="text-slate-300">DATA</span> Encrypting Claim-Payload #8291</p>
                            <p className="text-slate-500">[08:42:10] <span className="text-emerald-500">SUCCESS</span> Payload delivered to EDI 270/271</p>
                            <p className="text-slate-500">[08:42:45] <span className="text-amber-400">WARN</span> Thread-12 (EOB Recon) - High Latency</p>
                            <p className="text-slate-500">[08:43:01] <span className="text-slate-300">INFO</span> Learning pattern recognized for Payer-Cigna</p>
                            <p className="text-slate-500">[08:44:12] <span className="text-emerald-500">RETRY</span> Thread-12 successful after fallback</p>
                            <div className="animate-pulse bg-emerald-500/20 text-emerald-500 px-2 py-0.5 rounded w-fit mt-4">Waiting for next automation sequence...</div>
                        </div>
                        <div className="p-4 bg-slate-800 border-t border-slate-700 flex gap-2">
                            <input
                                type="text"
                                placeholder="Console command..."
                                disabled
                                className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-slate-400 outline-none"
                            />
                            <button className="px-3 py-1.5 bg-slate-700 text-slate-300 rounded text-[10px] font-bold">RUN</button>
                        </div>
                    </div>

                    <div className="bg-medical-800 rounded-2xl p-6 text-white shadow-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Zap className="text-blue-300" />
                            <h5 className="font-bold">Edge Processing Efficiency</h5>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between text-xs">
                                <span className="text-blue-200">Processing Speed</span>
                                <span className="font-bold">142 tx / sec</span>
                            </div>
                            <div className="w-full h-1.5 bg-blue-900 rounded-full">
                                <div className="w-4/5 h-full bg-blue-300 rounded-full"></div>
                            </div>
                            <p className="text-[10px] text-blue-200 leading-relaxed italic">
                                "Currently utilizing 78% of allocated RCM automation capacity."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BotCard = ({ bot }) => (
    <div className="card group hover:border-medical-300 transition-all cursor-pointer">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-2 rounded-lg ${bot.status === 'Running' ? 'bg-emerald-50 text-emerald-600' :
                    bot.status === 'Paused' ? 'bg-slate-100 text-slate-500' :
                        'bg-rose-50 text-rose-600'
                }`}>
                <Bot size={20} />
            </div>
            <div className="flex items-center gap-2">
                {bot.status === 'Running' && (
                    <div className="flex gap-0.5">
                        <span className="w-1 h-3 bg-emerald-500 rounded-full animate-[bounce_1s_infinite_100ms]"></span>
                        <span className="w-1 h-3 bg-emerald-500 rounded-full animate-[bounce_1s_infinite_300ms]"></span>
                        <span className="w-1 h-3 bg-emerald-500 rounded-full animate-[bounce_1s_infinite_500ms]"></span>
                    </div>
                )}
                <span className={`text-[10px] font-black uppercase tracking-widest ${bot.status === 'Running' ? 'text-emerald-600' : bot.status === 'Paused' ? 'text-slate-400' : 'text-rose-600'}`}>
                    {bot.status}
                </span>
            </div>
        </div>
        <h5 className="font-bold text-slate-800">{bot.name}</h5>
        <p className="text-xs text-slate-500 mb-4">{bot.task}</p>

        <div className="space-y-3 mb-6">
            <div className="flex justify-between text-[11px]">
                <span className="text-slate-400 font-bold uppercase tracking-tighter">Success Rate</span>
                <span className="text-slate-800 font-bold">{bot.successRate}</span>
            </div>
            <div className="flex justify-between text-[11px]">
                <span className="text-slate-400 font-bold uppercase tracking-tighter">Runtime</span>
                <span className="text-slate-800 font-bold">{bot.runtime}</span>
            </div>
        </div>

        <div className="flex gap-2">
            <button className="flex-1 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-[10px] font-bold flex items-center justify-center gap-2 hover:bg-slate-100">
                <Pause size={12} fill="currentColor" /> PAUSE
            </button>
            <button className="p-1.5 border border-slate-200 text-slate-400 rounded-lg hover:bg-slate-50">
                <ChevronRight size={14} />
            </button>
        </div>
    </div>
);

const LiveStat = ({ label, value, trend, status }) => (
    <div className="card">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
            <h4 className="text-2xl font-black text-slate-800">{value}</h4>
            {trend && <span className="text-xs font-bold text-emerald-500">{trend}</span>}
            {status && <span className={`text-[10px] font-bold px-1.5 rounded uppercase tracking-tighter ${status === 'healthy' ? 'bg-emerald-50 text-emerald-600' :
                    status === 'fast' ? 'bg-blue-50 text-blue-600' :
                        'bg-medical-50 text-medical-800'
                }`}>{status}</span>}
        </div>
    </div>
);

import { Plus } from 'lucide-react';

export default RPABots;
