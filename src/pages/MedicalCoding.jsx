import React from 'react';
import {
    FileText,
    BrainCircuit,
    CheckCircle2,
    XCircle,
    HelpCircle,
    AlertCircle,
    Maximize2,
    ChevronRight,
    ChevronDown,
    DollarSign
} from 'lucide-react';

const MedicalCoding = () => {
    const [encounter, setEncounter] = React.useState(null);
    const [suggestions, setSuggestions] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    const fetchData = async () => {
        try {
            const encRes = await fetch('http://127.0.0.1:8080/api/encounters/number/E-99214');
            const encData = await encRes.json();
            setEncounter(encData);

            const sugRes = await fetch(`http://127.0.0.1:8080/api/coding/suggestions/${encData.id}`);
            const sugData = await sugRes.json();
            setSuggestions(sugData);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching coding data:', err);
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchData();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await fetch('http://127.0.0.1:8080/api/coding/status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status })
            });
            fetchData(); // Refresh list
        } catch (err) {
            console.error('Update failed:', err);
        }
    };

    if (loading) return <div className="p-20 text-center font-bold text-slate-400">Loading Encounter Data...</div>;

    const projectedRevenue = suggestions
        .filter(s => s.status === 'accepted')
        .reduce((sum, s) => sum + (parseFloat(s.impact.replace(/[^0-9.-]+/g, "")) || 0), 0) + 125; // Base estimate

    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 h-full">
            {/* Left Column: Clinical Notes Viewer */}
            <div className="flex flex-col h-full space-y-4">
                <div className="card h-full flex flex-col p-0 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <FileText className="text-slate-400" size={20} />
                            <h4 className="font-bold text-slate-800">Clinical Encounter Note</h4>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Encounter #{encounter?.encounter_number}</span>
                    </div>
                    <div className="flex-1 p-8 overflow-y-auto space-y-6 text-slate-600 bg-white">
                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Chief Complaint</h5>
                            <p className="text-lg text-slate-800 font-medium italic">"{encounter?.chief_complaint}"</p>
                        </div>

                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">History of Present Illness</h5>
                            <p>{encounter?.hpi}</p>
                        </div>

                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Physical Examination</h5>
                            <p>{encounter?.physical_exam}</p>
                        </div>

                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Assessment & Plan</h5>
                            <p>{encounter?.assessment_plan}</p>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-100 text-xs font-medium text-slate-400 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        AI OCR Confidence: 99.8% (Handwritten notes processed successfully)
                    </div>
                </div>
            </div>

            {/* Right Column: AI Assistance */}
            <div className="space-y-6 flex flex-col">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <BrainCircuit size={20} className="text-medical-600" />
                        <h3 className="text-lg font-bold text-slate-800">AI Coding Assistant</h3>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Active Learning Mode</span>
                    </div>
                </div>

                {/* Suggested Codes */}
                <div className="space-y-4 flex-1">
                    {suggestions.map(s => (
                        <CodeActionCard
                            key={s.id}
                            code={s.code}
                            label={s.label}
                            confidence={s.confidence}
                            type={s.type}
                            impact={s.impact}
                            status={s.status}
                            onAccept={() => updateStatus(s.id, 'accepted')}
                            onReject={() => updateStatus(s.id, 'rejected')}
                        />
                    ))}
                </div>

                {/* Summary Footer */}
                <div className="card bg-slate-900 text-white border-0">
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold text-sm tracking-wide uppercase text-slate-400">Projected Revenue Impact</h5>
                        <DollarSign size={20} className="text-emerald-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-white">${projectedRevenue.toFixed(2)}</span>
                        <span className="text-emerald-400 text-xs font-bold">+12% vs Manual Average</span>
                    </div>
                    <div className="mt-6 flex gap-3">
                        <button onClick={() => alert('Claim Submitted to Payer!')} className="flex-1 py-3 bg-medical-800 text-white rounded-xl font-bold hover:bg-medical-700 transition-all">
                            Finalize & Submit Claim
                        </button>
                        <button className="px-4 py-3 bg-slate-800 text-slate-400 rounded-xl font-bold hover:bg-slate-700 transition-all">
                            Audit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CodeActionCard = ({ code, label, confidence, type, impact, status, onAccept, onReject }) => (
    <div className={`card ${status === 'accepted' ? 'border-emerald-200 bg-emerald-50/10' : status === 'rejected' ? 'opacity-50 grayscale' : 'hover:border-medical-300'} transition-all group relative`}>
        <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
                <div className={`px-2 py-1 rounded text-[10px] font-black tracking-widest ${type === 'CPT' ? 'bg-orange-100 text-orange-700' : 'bg-medical-100 text-medical-800'}`}>
                    {type}
                </div>
                <div className="text-lg font-black font-mono text-slate-900 group-hover:text-medical-800 transition-colors">{code}</div>
            </div>
            <div className="flex flex-col items-end">
                <span className={`text-xs font-bold ${parseInt(confidence) > 90 ? 'text-emerald-600' : 'text-amber-500'}`}>{confidence} Confidence</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{impact}</span>
            </div>
        </div>
        <p className="text-sm font-semibold text-slate-700 mt-2 mb-4 leading-snug">{label}</p>

        <div className="flex gap-2">
            {status === 'suggested' ? (
                <>
                    <button onClick={onAccept} className="flex-1 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all">
                        <CheckCircle2 size={14} /> Accept
                    </button>
                    <button onClick={onReject} className="flex-1 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all">
                        <XCircle size={14} /> Reject
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-400 rounded-lg hover:bg-slate-50 transition-all">
                        <Maximize2 size={12} />
                    </button>
                </>
            ) : status === 'accepted' ? (
                <div className="w-full py-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-lg text-xs font-bold flex items-center justify-center gap-2">
                    <CheckCircle2 size={14} /> Code Accepted • Included in Claim
                </div>
            ) : (
                <button onClick={onAccept} className="w-full py-1.5 bg-slate-200 text-slate-500 rounded-lg text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all">
                    Restore Suggestion
                </button>
            )}
        </div>
    </div>
);

export default MedicalCoding;
