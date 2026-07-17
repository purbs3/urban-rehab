"use client";

import { useState } from "react";

// डमी एक्सरसाइज़ डेटा (बाद में इसे हम आपके डेटाबेस से लाएंगे)
const EXERCISE_DATABASE = [
    { id: 1, name: "Straight Leg Raise (SLR)", target: "Knee / Quad", type: "Strengthening" },
    { id: 2, name: "Pelvic Bridging", target: "Core / Glutes", type: "Core" },
    { id: 3, name: "Cervical Retraction (Chin Tucks)", target: "Neck", type: "Postural" },
    { id: 4, name: "Scapular Retraction", target: "Upper Back", type: "Strengthening" },
    { id: 5, name: "Ankle Toe Movements (ATM)", target: "Ankle", type: "Mobility" },
    { id: 6, name: "Wall Slides", target: "Knee", type: "Rehab" },
];

type PrescribedExercise = {
    id: number;
    name: string;
    sets: string;
    reps: string;
    hold: string;
    frequency: string;
};

export default function AdminHEPBuilder() {
    const [selectedPatient, setSelectedPatient] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [prescription, setPrescription] = useState<PrescribedExercise[]>([]);
    const [saving, setSaving] = useState(false);

    // Filter exercises based on search
    const filteredExercises = EXERCISE_DATABASE.filter(ex =>
        ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ex.target.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const addExercise = (ex: any) => {
        if (prescription.find(p => p.id === ex.id)) return; // पहले से है तो दोबारा न जुड़ें
        setPrescription([...prescription, { ...ex, sets: "3", reps: "10", hold: "5", frequency: "Twice a day" }]);
    };

    const removeExercise = (id: number) => {
        setPrescription(prescription.filter(p => p.id !== id));
    };

    const updatePrescription = (id: number, field: string, value: string) => {
        setPrescription(prescription.map(p => p.id === id ? { ...p, [field]: value } : p));
    };

    const handleSavePlan = () => {
        if (!selectedPatient) {
            alert("Please select a patient first!");
            return;
        }
        setSaving(true);
        // डमी API कॉल का इफ़ेक्ट
        setTimeout(() => {
            setSaving(false);
            alert("Exercise Plan sent to the patient successfully!");
            setPrescription([]);
            setSelectedPatient("");
        }, 1500);
    };

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col h-[80vh]">

            {/* Header */}
            <div className="p-5 lg:p-6 border-b border-navy-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-navy-50/30">
                <div>
                    <h2 className="text-navy-900 font-extrabold text-xl font-serif">Home Exercise Program (HEP) Builder</h2>
                    <p className="text-navy-400 text-xs font-medium mt-1">Design and assign custom rehab protocols</p>
                </div>
            </div>

            {/* Main Content Split */}
            <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">

                {/* LEFT PANEL: Selection & Library */}
                <div className="w-full lg:w-1/3 border-r border-navy-50 flex flex-col bg-white shrink-0">
                    <div className="p-5 space-y-5">

                        {/* 1. Patient Selection */}
                        <div>
                            <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">Select Patient</label>
                            <div className="relative">
                                <select
                                    value={selectedPatient}
                                    onChange={(e) => setSelectedPatient(e.target.value)}
                                    className="w-full pl-4 pr-10 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500 appearance-none"
                                >
                                    <option value="" disabled>Choose a patient...</option>
                                    <option value="1">Rahul Kumar (Knee Rehab)</option>
                                    <option value="2">Amit Singh (Sports Injury)</option>
                                    <option value="3">Priya Sharma (Cervical)</option>
                                </select>
                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                    <svg className="w-4 h-4 text-navy-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                                </div>
                            </div>
                        </div>

                        <hr className="border-navy-50" />

                        {/* 2. Exercise Search */}
                        <div>
                            <label className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-widest mb-2">Search Exercise Library</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="w-4 h-4 text-navy-300" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="e.g. Knee, Cervical, SLR..."
                                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-navy-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gold-500 transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 3. Exercise List (Scrollable) */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-5 pt-0">
                        <div className="space-y-3">
                            {filteredExercises.map((ex) => (
                                <div key={ex.id} className="p-3.5 bg-navy-50/50 border border-navy-100 rounded-xl flex items-center justify-between hover:border-gold-300 transition-colors group">
                                    <div>
                                        <p className="text-sm font-extrabold text-navy-900">{ex.name}</p>
                                        <p className="text-[10px] font-bold text-navy-400 uppercase tracking-wider mt-0.5">{ex.target}</p>
                                    </div>
                                    <button
                                        onClick={() => addExercise(ex)}
                                        className="w-8 h-8 rounded-lg bg-white border border-navy-200 flex items-center justify-center text-navy-600 hover:bg-gold-400 hover:text-navy-900 hover:border-gold-400 transition-all shadow-sm"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                                    </button>
                                </div>
                            ))}
                            {filteredExercises.length === 0 && (
                                <p className="text-center text-xs text-navy-400 font-medium py-4">No exercises found.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL: Prescription Builder */}
                <div className="w-full lg:w-2/3 flex flex-col bg-[#F4F6F9] relative">

                    {prescription.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                            <div className="w-20 h-20 mb-5 bg-white rounded-full flex items-center justify-center border-2 border-dashed border-navy-200 shadow-sm">
                                <svg className="w-8 h-8 text-navy-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                            </div>
                            <h3 className="text-lg font-extrabold text-navy-900 font-serif">No Exercises Added</h3>
                            <p className="text-sm text-navy-400 mt-2 max-w-sm">Search and add exercises from the library on the left to build a custom protocol.</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex-1 overflow-y-auto p-5 lg:p-8 space-y-4 custom-scrollbar">
                                {prescription.map((item, index) => (
                                    <div key={item.id} className="bg-white p-5 rounded-2xl border border-navy-100 shadow-sm relative group animate-in fade-in slide-in-from-bottom-2">

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeExercise(item.id)}
                                            className="absolute top-4 right-4 text-red-400 hover:text-red-600 p-1 bg-red-50 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>

                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-8 h-8 rounded-full bg-navy-50 text-navy-900 font-extrabold text-xs flex items-center justify-center border border-navy-100 shrink-0">
                                                {index + 1}
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-extrabold text-navy-900">{item.name}</h4>
                                                <p className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mt-0.5">{item.type} Protocol</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                            <div>
                                                <label className="block text-[10px] font-bold text-navy-400 mb-1.5 uppercase">Sets</label>
                                                <input type="number" value={item.sets} onChange={(e) => updatePrescription(item.id, 'sets', e.target.value)} className="w-full px-3 py-2 bg-navy-50 border border-navy-100 rounded-lg text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500" />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-bold text-navy-400 mb-1.5 uppercase">Reps</label>
                                                <input type="number" value={item.reps} onChange={(e) => updatePrescription(item.id, 'reps', e.target.value)} className="w-full px-3 py-2 bg-navy-50 border border-navy-100 rounded-lg text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500" />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-bold text-navy-400 mb-1.5 uppercase">Hold (Sec)</label>
                                                <input type="number" value={item.hold} onChange={(e) => updatePrescription(item.id, 'hold', e.target.value)} className="w-full px-3 py-2 bg-navy-50 border border-navy-100 rounded-lg text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500" />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-bold text-navy-400 mb-1.5 uppercase">Frequency</label>
                                                <select value={item.frequency} onChange={(e) => updatePrescription(item.id, 'frequency', e.target.value)} className="w-full px-3 py-2 bg-navy-50 border border-navy-100 rounded-lg text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500 appearance-none">
                                                    <option>Once a day</option>
                                                    <option>Twice a day</option>
                                                    <option>Thrice a day</option>
                                                    <option>Alternate days</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Action Footer */}
                            <div className="bg-white p-5 border-t border-navy-100 flex items-center justify-between shrink-0 shadow-[0_-4px_20px_rgb(0,0,0,0.02)]">
                                <div className="hidden sm:block">
                                    <p className="text-sm font-extrabold text-navy-900">{prescription.length} Exercises Added</p>
                                    <p className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mt-0.5">Ready to assign</p>
                                </div>
                                <button
                                    onClick={handleSavePlan}
                                    disabled={saving || prescription.length === 0}
                                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-navy-900 to-navy-800 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {saving ? (
                                        <>
                                            <svg className="animate-spin w-4 h-4 text-gold-400" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            Saving Protocol...
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            Assign to Patient
                                        </>
                                    )}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}