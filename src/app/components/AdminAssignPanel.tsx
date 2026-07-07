"use client";
import { useState, useEffect } from "react";

type ClinicalExercise = {
    id: number;
    exerciseCode: string;
    name: string;
    category: string;
    bodyPart: string;
    defaultSets: number;
    defaultReps: number;
};

export default function AdminAssignPanel() {
    const [exercisesList, setExercisesList] = useState<ClinicalExercise[]>([]);
    const [patientMobile, setPatientMobile] = useState("");
    const [selectedExerciseId, setSelectedExerciseId] = useState("");
    const [dayOfPlan, setDayOfPlan] = useState("1");
    const [customSets, setCustomSets] = useState("3");
    const [customReps, setCustomReps] = useState("10");

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

    // क्लीनिकल लाइब्रेरी लोड करना
    useEffect(() => {
        async function fetchLibrary() {
            try {
                const res = await fetch("/api/exercises/custom"); // अपनी लोकल लिस्ट लाने के लिए
                const data = await res.json();
                setExercisesList(data.exercises || []);
            } catch (err) {
                console.error("Error fetching exercises", err);
            }
        }
        fetchLibrary();
    } [], []);

    // जब थेरेपिस्ट कोई एक्सरसाइज चुने, तो डिफॉल्ट सेट्स/रेप्स ऑटो-फिल हो जाएं
    const handleExerciseChange = (id: string) => {
        setSelectedExerciseId(id);
        const ex = exercisesList.find((e) => e.id === parseInt(id));
        if (ex) {
            setCustomSets(ex.defaultSets.toString());
            setCustomReps(ex.defaultReps.toString());
        }
    };

    const handleAssign = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        try {
            const res = await fetch("/api/exercises/assign", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    patientMobile,
                    exerciseId: parseInt(selectedExerciseId),
                    dayOfPlan: parseInt(dayOfPlan),
                    customSets: parseInt(customSets),
                    customReps: parseInt(customReps),
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Something went wrong");

            setStatus({ type: "success", msg: "प्रोटोकॉल मरीज के पोर्टल पर सफलतापूर्वक लाइव कर दिया गया है!" });
            setPatientMobile("");
            setSelectedExerciseId("");
        } catch (err: any) {
            setStatus({ type: "error", msg: err.message || "Failed to assign." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-navy-100 p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-navy-900 rounded-xl flex items-center justify-center text-gold-400 font-bold">🩺</div>
                <div>
                    <h3 className="text-navy-900 font-extrabold text-lg font-serif">Clinical HEP Assignment</h3>
                    <p className="text-navy-400 text-xs">मरीज के लिए रिहैब प्रोटोकॉल कस्टमाइज़ और असाइन करें</p>
                </div>
            </div>

            {status && (
                <div className={`p-4 rounded-xl mb-5 border text-sm font-medium ${status.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
                    {status.msg}
                </div>
            )}

            <form onSubmit={handleAssign} className="space-y-4">
                {/* Patient Mobile */}
                <div>
                    <label className="block text-navy-700 text-xs font-bold mb-1.5">Patient Mobile Number (10-Digit)</label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400 text-sm font-semibold">+91</span>
                        <input type="tel" required value={patientMobile} onChange={(e) => setPatientMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter number" className="w-full pl-12 pr-4 py-3.5 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 transition-all" />
                    </div>
                </div>

                {/* Dropdown Selection */}
                <div>
                    <label className="block text-navy-700 text-xs font-bold mb-1.5">Select Clinical Exercise</label>
                    <select required value={selectedExerciseId} onChange={(e) => handleExerciseChange(e.target.value)} className="w-full px-4 py-3.5 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500 appearance-none cursor-pointer">
                        <option value="">-- Choose Protocol --</option>
                        {exercisesList.map((ex) => (
                            <option key={ex.id} value={ex.id}>
                                [{ex.exerciseCode}] {ex.name} ({ex.bodyPart})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Logic Controls */}
                <div className="grid grid-cols-3 gap-3">
                    <div>
                        <label className="block text-navy-700 text-xs font-bold mb-1.5">Plan Day</label>
                        <input type="number" min="1" max="90" value={dayOfPlan} onChange={(e) => setDayOfPlan(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-navy-700 text-xs font-bold mb-1.5">Sets</label>
                        <input type="number" min="1" value={customSets} onChange={(e) => setCustomSets(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none" />
                    </div>
                    <div>
                        <label className="block text-navy-700 text-xs font-bold mb-1.5">Reps</label>
                        <input type="number" min="1" value={customReps} onChange={(e) => setCustomReps(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none" />
                    </div>
                </div>

                {/* CTA */}
                <button type="submit" disabled={loading || !selectedExerciseId || patientMobile.length < 10} className="w-full py-4 bg-linear-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 shadow-lg disabled:opacity-40 transition-all">
                    {loading ? "Assigning Protocol..." : "Assign Exercise to Patient"}
                </button>
            </form>
        </div>
    );
}