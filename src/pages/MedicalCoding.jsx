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
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Encounter #E-99214</span>
                    </div>
                    <div className="flex-1 p-8 overflow-y-auto space-y-6 text-slate-600 bg-white">
                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Chief Complaint</h5>
                            <p className="text-lg text-slate-800 font-medium italic">"Shortness of breath and persistent cough for 4 days."</p>
                        </div>

                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">History of Present Illness</h5>
                            <p>
                                The patient is a 64-year-old female with a history of <span className="bg-yellow-100 px-1 rounded font-semibold text-slate-900 border-b-2 border-yellow-400 cursor-help" title="Identified Condition: Hypertension">hypertension</span> and <span className="bg-yellow-100 px-1 rounded font-semibold text-slate-900 border-b-2 border-yellow-400 cursor-help" title="Identified Condition: Type 2 Diabetes">type 2 diabetes</span>. She reports gradual onset of dyspnea on exertion starting last Thursday. Associated symptoms include a non-productive cough and mild fatigue. Denies chest pain, fever, or chills.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Physical Examination</h5>
                            <p>
                                Vitals: BP 142/88, HR 82, RR 20, SpO2 94% on RA.
                                Lungs: Reduced breath sounds at the right lung base. <span className="bg-blue-100 px-1 rounded font-semibold text-slate-900 border-b-2 border-blue-400 cursor-help" title="Clinical Finding: Rales">Scattered rales</span> noted bilaterally in lower fields.
                                CV: RRR, no murmurs.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Assessment & Plan</h5>
                            <p>
                                1. <span className="bg-green-100 px-1 rounded font-semibold text-slate-900 border-b-2 border-green-400 cursor-help" title="Diagnosis Target: Acute Bronchitis">Acute bronchitis</span> versus early community-acquired pneumonia.
                                2. COPD exacerbation ruled out.
                                Plan: CXR ordered. Sputum culture pending. Start azithromycin pack. Patient to follow up in 48 hours.
                            </p>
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
                    <CodeActionCard
                        code="J20.9"
                        label="Acute bronchitis, unspecified"
                        confidence="94%"
                        type="ICD-10-CM"
                        impact="+$450.00"
                        status="suggested"
                    />
                    <CodeActionCard
                        code="99214"
                        label="Office/Outpatient Visit Est. Moderate"
                        confidence="98%"
                        type="CPT"
                        impact="+$125.00"
                        status="accepted"
                    />
                    <CodeActionCard
                        code="I10"
                        label="Essential (primary) hypertension"
                        confidence="82%"
                        type="ICD-10-CM"
                        impact="Risk Adjustment"
                        status="suggested"
                    />
                </div>

                {/* Summary Footer */}
                <div className="card bg-slate-900 text-white border-0">
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold text-sm tracking-wide uppercase text-slate-400">Projected Revenue Impact</h5>
                        <DollarSign size={20} className="text-emerald-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-white">$575.00</span>
                        <span className="text-emerald-400 text-xs font-bold">+12% vs Manual Average</span>
                    </div>
                    <div className="mt-6 flex gap-3">
                        <button className="flex-1 py-3 bg-medical-800 text-white rounded-xl font-bold hover:bg-medical-700 transition-all">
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

const CodeActionCard = ({ code, label, confidence, type, impact, status }) => (
    <div className={`card ${status === 'accepted' ? 'border-emerald-200 bg-emerald-50/10' : 'hover:border-medical-300'} transition-all group relative`}>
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
                    <button className="flex-1 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all">
                        <CheckCircle2 size={14} /> Accept
                    </button>
                    <button className="flex-1 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all">
                        <XCircle size={14} /> Reject
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-400 rounded-lg hover:bg-slate-50 transition-all">
                        <Maximize2 size={12} />
                    </button>
                </>
            ) : (
                <div className="w-full py-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-lg text-xs font-bold flex items-center justify-center gap-2">
                    <CheckCircle2 size={14} /> Code Accepted • Included in Claim
                </div>
            )}
        </div>
    </div>
);

export default MedicalCoding;
