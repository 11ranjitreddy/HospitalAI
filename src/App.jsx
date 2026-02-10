import React, { useState } from 'react';
import {
    LayoutDashboard,
    Users,
    ShieldCheck,
    FileText,
    ClipboardList,
    AlertCircle,
    RotateCcw,
    CircleDollarSign,
    Search,
    Bell,
    User,
    ChevronLeft,
    ChevronRight,
    BrainCircuit,
    Bot,
    BarChart3,
    Lock,
    Settings,
    HelpCircle,
    Sparkles,
    Moon,
    Sun
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// Pages
import Dashboard from './pages/Dashboard';
import PatientIntake from './pages/PatientIntake';
import ClaimsManagement from './pages/ClaimsManagement';
import AIControlCenter from './pages/AIControlCenter';
import MedicalCoding from './pages/MedicalCoding';
import DenialPrediction from './pages/DenialPrediction';
import RPABots from './pages/RPABots';
import Appeals from './pages/Appeals';
import RevenueAnalytics from './pages/RevenueAnalytics';
import InsuranceVerification from './pages/InsuranceVerification';
import FraudDetection from './pages/FraudDetection';
import Compliance from './pages/Compliance';
import PaymentPosting from './pages/PaymentPosting';
import SystemSettings from './pages/SystemSettings';

// Placeholder for remaining ones
const Placeholder = ({ name }) => (
    <div className="card min-h-[400px] flex flex-col justify-center items-center text-slate-400 border-dashed border-2 dark:bg-slate-900 dark:border-slate-800">
        <Settings size={48} strokeWidth={1} />
        <p className="mt-4 font-medium">Module Screen Content: {name}</p>
        <p className="text-sm">Implementing full UI components for this module...</p>
    </div>
);

const modules = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', component: Dashboard },
    { id: 'intake', icon: Users, label: 'Patient Intake', component: PatientIntake },
    { id: 'insurance', icon: ShieldCheck, label: 'Insurance Verification', component: InsuranceVerification },
    { id: 'coding', icon: BrainCircuit, label: 'Medical Coding', component: MedicalCoding },
    { id: 'claims', icon: ClipboardList, label: 'Claims Management', component: ClaimsManagement },
    { id: 'denial', icon: AlertCircle, label: 'Denial Prediction', component: DenialPrediction },
    { id: 'appeals', icon: RotateCcw, label: 'Appeals', component: Appeals },
    { id: 'payment', icon: CircleDollarSign, label: 'Payment Posting', component: PaymentPosting },
    { id: 'fraud', icon: Lock, label: 'Fraud Detection', component: FraudDetection },
    { id: 'agents', icon: Sparkles, label: 'AI Agents', component: AIControlCenter },
    { id: 'bots', icon: Bot, label: 'RPA Bots', component: RPABots },
    { id: 'analytics', icon: BarChart3, label: 'Analytics', component: RevenueAnalytics },
    { id: 'compliance', icon: ShieldCheck, label: 'Compliance', component: Compliance },
    { id: 'settings', icon: Settings, label: 'Settings', component: SystemSettings },
];

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const activeModule = modules.find(m => m.id === activeTab);
    const ActiveComponent = activeModule?.component || (() => <Placeholder name={activeModule?.label} />);

    return (
        <div className={`flex h-screen overflow-hidden ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
            {/* Sidebar */}
            <aside className={`bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 flex flex-col ${sidebarCollapsed ? 'w-20' : 'w-72'} z-30`}>
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-medical-800 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-medical-900/20">
                        <ShieldCheck size={24} />
                    </div>
                    {!sidebarCollapsed && <span className="text-xl font-bold dark:text-white tracking-tight truncate">MediRCM Platform</span>}
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
                    {modules.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`sidebar-item dark:hover:bg-slate-800 ${activeTab === item.id ? 'sidebar-item-active dark:bg-medical-900/40 dark:text-medical-400' : 'dark:text-slate-400'} ${sidebarCollapsed ? 'justify-center px-0' : ''}`}
                            title={sidebarCollapsed ? item.label : ''}
                        >
                            <item.icon size={18} className={activeTab === item.id ? 'text-medical-800' : 'text-slate-500'} />
                            {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                        </div>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
                    >
                        {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
                {/* Top Navbar */}
                <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20">
                    <div className="flex items-center gap-4 w-96">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Global search..."
                                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-medical-400 dark:text-white text-xs"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-5">
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
                        >
                            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <div className="relative cursor-pointer text-slate-400 hover:text-medical-800 transition-colors">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[9px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 font-bold">4</span>
                        </div>
                        <div className="flex items-center gap-3 pl-5 border-l border-slate-200 dark:border-slate-800">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold dark:text-white leading-none">Sarah Mitchell</p>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">Hospital Admin</p>
                            </div>
                            <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold text-xs border border-medical-100 dark:border-medical-900">
                                SM
                            </div>
                        </div>
                    </div>
                </header>

                {/* Global Page Content */}
                <main className="flex-1 overflow-y-auto p-6 md:p-8 flex gap-8 custom-scrollbar">
                    <div className="flex-1 min-w-0">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-8 pb-10"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-xl md:text-2xl font-black dark:text-white capitalize tracking-tight leading-none">{activeTab.replace('-', ' ')} Overview</h1>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Monitoring AI Agent activity and RCM performance metrics.</p>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-bold text-slate-500 hover:bg-white transition-all shadow-sm">VIEW REPORTS</button>
                                    <button className="px-4 py-1.5 bg-medical-800 text-white rounded-lg text-[10px] font-bold shadow-lg shadow-medical-900/20 hover:bg-medical-700 transition-all">SYSTEM ACTIONS</button>
                                </div>
                            </div>

                            <ActiveComponent />
                        </motion.div>
                    </div>

                    {/* Right Sidebar - AI Context Panel */}
                    <aside className="w-72 shrink-0 space-y-6 hidden xl:block">
                        <div className="bg-medical-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
                            <div className="relative z-10 text-left">
                                <div className="flex items-center gap-2 mb-4">
                                    <Sparkles size={16} className="text-blue-300 animate-pulse" />
                                    <span className="font-bold text-[10px] tracking-widest uppercase">Contextual AI</span>
                                </div>
                                <h4 className="text-base font-bold mb-2">Denial Risk Flag</h4>
                                <p className="text-blue-100 text-[11px] leading-relaxed mb-5">
                                    Detected recurring denials for Medicare Advantage claims. Proactive correction logic suggested for 12 queued items.
                                </p>
                                <button className="w-full py-2 bg-white text-medical-900 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-blue-50 transition-all">
                                    Apply Fixes
                                </button>
                            </div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                        </div>

                        <div className="space-y-4">
                            <h5 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em] px-2">Decision Stream</h5>
                            <div className="space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="card dark:bg-slate-900 dark:border-slate-800 p-4 space-y-2 group cursor-pointer hover:border-medical-400 transition-all shadow-sm border-l-4 border-l-emerald-500">
                                        <div className="flex justify-between items-start">
                                            <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 flex items-center justify-center">
                                                <BrainCircuit size={14} />
                                            </span>
                                            <span className="text-[9px] font-bold text-slate-300 uppercase">2m ago</span>
                                        </div>
                                        <p className="text-xs font-bold dark:text-slate-200">Auto-corrected #8291</p>
                                        <p className="text-[9px] font-bold text-slate-400">Payer: Aetna • Level 2 Fix</p>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-2 text-[10px] font-bold text-slate-400 hover:text-medical-800 uppercase tracking-widest text-center transition-colors">View All Decisions</button>
                        </div>
                    </aside>
                </main>
            </div>

            {/* Floating AI Assistant */}
            <div className="absolute bottom-6 right-6 z-50">
                <button className="w-12 h-12 bg-medical-800 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group relative">
                    <Sparkles size={20} />
                    <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-3 py-2 rounded-xl shadow-2xl text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
                        MediAI Assistant
                    </div>
                </button>
            </div>
        </div>
    );
}

export default App;
