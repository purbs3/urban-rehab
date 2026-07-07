"use client";

import { useState, useEffect, useCallback } from "react";
import { IconSearch, IconLightning, IconCheckCircle, IconClinic, IconBrain, IconSpine, IconVideo } from "./icons";

type WgerExercise = {
  wgerId: number;
  name: string;
  description: string;
  category: string;
  muscles: string[];
  imageUrl: string | null;
  videoUrl: string | null;
  source: "wger";
};

type CustomExercise = {
  id: number;
  name: string;
  description: string | null;
  category: string;
  bodyPart: string | null;
  difficulty: string;
  sets: number | null;
  reps: number | null;
  videoUrl: string | null;
  thumbnailUrl: string | null;
  targetCondition: string | null;
  source: "custom";
};

type UnifiedExercise = WgerExercise | CustomExercise;

const bodyPartCategories = [
  { id: "", label: "All" },
  { id: "10", label: "Abs" },
  { id: "8", label: "Arms" },
  { id: "12", label: "Back" },
  { id: "14", label: "Calves" },
  { id: "11", label: "Chest" },
  { id: "9", label: "Legs" },
  { id: "13", label: "Shoulders" },
];

const conditionTags = ["SCI", "Stroke", "Parkinson's", "Post-Op Knee", "Post-Op Spine", "Frozen Shoulder", "ACL Recovery"];

export default function ExerciseLibrary() {
  const [activeTab, setActiveTab] = useState<"browse" | "custom" | "assign">("browse");
  const [wgerExercises, setWgerExercises] = useState<WgerExercise[]>([]);
  const [customExercises, setCustomExercises] = useState<CustomExercise[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [assignQueue, setAssignQueue] = useState<UnifiedExercise[]>([]);
  const [assignMobile, setAssignMobile] = useState("");
  const [assignStatus, setAssignStatus] = useState<"idle" | "saving" | "done">("idle");

  // Custom form
  const [formName, setFormName] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formCategory, setFormCategory] = useState("Neuro-Rehab");
  const [formCondition, setFormCondition] = useState("");
  const [formSets, setFormSets] = useState("3");
  const [formReps, setFormReps] = useState("10");
  const [formVideoUrl, setFormVideoUrl] = useState("");
  const [formSaving, setFormSaving] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Fetch wger exercises
  const fetchWger = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (category) params.set("category", category);
      params.set("limit", "12");
      const res = await fetch(`/api/exercises/wger?${params}`);
      const data = await res.json();
      setWgerExercises(data.exercises || []);
    } catch { /* ignore */ }
    setLoading(false);
  }, [search, category]);

  // Fetch custom exercises
  const fetchCustom = useCallback(async () => {
    try {
      const res = await fetch("/api/exercises/custom");
      const data = await res.json();
      setCustomExercises((data.exercises || []).map((e: CustomExercise) => ({ ...e, source: "custom" as const })));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    fetchWger();
    fetchCustom();
  }, [fetchWger, fetchCustom]);

  const toggleAssign = (ex: UnifiedExercise) => {
    const key = ex.source === "wger" ? `wger-${(ex as WgerExercise).wgerId}` : `custom-${(ex as CustomExercise).id}`;
    const exists = assignQueue.find((q) => {
      const k = q.source === "wger" ? `wger-${(q as WgerExercise).wgerId}` : `custom-${(q as CustomExercise).id}`;
      return k === key;
    });
    if (exists) {
      setAssignQueue(assignQueue.filter((q) => {
        const k = q.source === "wger" ? `wger-${(q as WgerExercise).wgerId}` : `custom-${(q as CustomExercise).id}`;
        return k !== key;
      }));
    } else {
      setAssignQueue([...assignQueue, ex]);
    }
  };

  const isInQueue = (ex: UnifiedExercise) => {
    const key = ex.source === "wger" ? `wger-${(ex as WgerExercise).wgerId}` : `custom-${(ex as CustomExercise).id}`;
    return assignQueue.some((q) => {
      const k = q.source === "wger" ? `wger-${(q as WgerExercise).wgerId}` : `custom-${(q as CustomExercise).id}`;
      return k === key;
    });
  };

  const handleAssignAll = async () => {
    if (!assignMobile || assignQueue.length === 0) return;
    setAssignStatus("saving");
    for (let i = 0; i < assignQueue.length; i++) {
      const ex = assignQueue[i];
      const body: Record<string, unknown> = { patientMobile: assignMobile, dayOfPlan: 1 };
      if (ex.source === "wger") {
        body.wgerExercise = ex;
      } else {
        body.exerciseId = (ex as CustomExercise).id;
      }
      await fetch("/api/exercises/assign", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    }
    setAssignStatus("done");
    setAssignQueue([]);
    setTimeout(() => setAssignStatus("idle"), 3000);
  };

  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSaving(true);
    try {
      await fetch("/api/exercises/custom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName, description: formDesc, category: formCategory, targetCondition: formCondition,
          sets: parseInt(formSets) || 3, reps: parseInt(formReps) || 10, videoUrl: formVideoUrl || null, difficulty: "hard",
        }),
      });
      setFormSuccess(true);
      setFormName(""); setFormDesc(""); setFormVideoUrl(""); setFormCondition("");
      fetchCustom();
      setTimeout(() => setFormSuccess(false), 3000);
    } catch { /* ignore */ }
    setFormSaving(false);
  };

  const renderExerciseCard = (ex: UnifiedExercise) => {
    const name = ex.name;
    const desc = ex.source === "wger" ? (ex as WgerExercise).description : (ex as CustomExercise).description || "";
    const img = ex.source === "wger" ? (ex as WgerExercise).imageUrl : (ex as CustomExercise).thumbnailUrl;
    const cat = ex.category;
    const muscles = ex.source === "wger" ? (ex as WgerExercise).muscles.join(", ") : (ex as CustomExercise).bodyPart || "";
    const condition = ex.source === "custom" ? (ex as CustomExercise).targetCondition : null;
    const queued = isInQueue(ex);

    return (
      <div key={ex.source === "wger" ? `w${(ex as WgerExercise).wgerId}` : `c${(ex as CustomExercise).id}`} className={`group rounded-2xl border-2 overflow-hidden transition-all ${queued ? "border-gold-400 ring-1 ring-gold-400/30 shadow-lg shadow-gold-500/10" : "border-navy-100 hover:border-navy-200"}`}>
        {/* Image */}
        <div className="aspect-[4/3] bg-navy-50 relative overflow-hidden">
          {img ? (
            <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-navy-300">
              {ex.source === "wger" ? <IconSpine size={40} className="text-navy-200" /> : <IconBrain size={40} className="text-gold-300" />}
            </div>
          )}
          {/* Source badge */}
          <div className="absolute top-2 left-2">
            <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded-md uppercase tracking-wider ${ex.source === "wger" ? "bg-blue-500 text-white" : "bg-gold-400 text-navy-900"}`}>
              {ex.source === "wger" ? "wger API" : "Custom"}
            </span>
          </div>
          {condition && (
            <div className="absolute top-2 right-2">
              <span className="px-2 py-0.5 bg-navy-900/80 text-gold-400 text-[9px] font-bold rounded-md">{condition}</span>
            </div>
          )}
          {/* Select overlay */}
          <button onClick={() => toggleAssign(ex)} className={`absolute inset-0 flex items-center justify-center transition-all ${queued ? "bg-gold-400/20" : "bg-navy-900/0 group-hover:bg-navy-900/30"}`}>
            {queued ? (
              <div className="w-10 h-10 bg-gold-400 rounded-full flex items-center justify-center shadow-lg"><IconCheckCircle size={20} className="text-navy-900" /></div>
            ) : (
              <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </div>
            )}
          </button>
        </div>
        {/* Content */}
        <div className="p-4">
          <p className="text-[10px] font-bold text-gold-600 uppercase tracking-wider mb-1">{cat}</p>
          <h4 className="text-sm font-bold text-navy-900 mb-1 line-clamp-1">{name}</h4>
          {muscles && <p className="text-[11px] text-navy-400 mb-2 line-clamp-1">Muscles: {muscles}</p>}
          {desc && <p className="text-[11px] text-navy-500 line-clamp-2 leading-relaxed">{desc}</p>}
        </div>
      </div>
    );
  };

  return (
    <section id="exercise-library" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 border border-navy-100">
            <IconLightning size={14} className="text-gold-500" />
            Hybrid Exercise Library
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-4 leading-tight">
            Build Recovery <span className="text-gold-500">Programs</span>
          </h2>
          <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
            Combine 800+ MSK exercises from the wger open-source database with our proprietary neuro-rehabilitation protocols.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { key: "browse" as const, label: "Browse wger Library", icon: <IconSearch size={16} /> },
            { key: "custom" as const, label: "Add Neuro-Protocol", icon: <IconBrain size={16} /> },
            { key: "assign" as const, label: `Assign to Patient (${assignQueue.length})`, icon: <IconClinic size={16} /> },
          ].map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeTab === tab.key ? "bg-navy-900 text-white shadow-lg shadow-navy-900/15" : "bg-navy-50 text-navy-500 hover:bg-navy-100 border border-navy-100"}`}>
              {tab.icon}{tab.label}
            </button>
          ))}
        </div>

        {/* ── Tab: Browse wger ── */}
        {activeTab === "browse" && (
          <div>
            {/* Search + Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <IconSearch size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === "Enter" && fetchWger()} placeholder="Search exercises (e.g. squat, bicep curl)..." className="w-full pl-11 pr-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all" />
              </div>
              <select value={category} onChange={(e) => { setCategory(e.target.value); }} className="px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 appearance-none cursor-pointer min-w-[140px]">
                {bodyPartCategories.map((c) => (<option key={c.id} value={c.id}>{c.label}</option>))}
              </select>
              <button onClick={fetchWger} className="px-5 py-3 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-navy-800 transition-all flex items-center gap-2 shrink-0">
                <IconSearch size={16} />Search
              </button>
            </div>

            {loading ? (
              <div className="text-center py-16">
                <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-navy-400 text-sm">Fetching from wger API...</p>
              </div>
            ) : wgerExercises.length === 0 ? (
              <div className="text-center py-16 bg-navy-50/30 rounded-2xl border border-navy-100">
                <IconSpine size={40} className="text-navy-200 mx-auto mb-3" />
                <p className="text-navy-400 text-sm">No exercises found. Try a different search or filter.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {wgerExercises.map(renderExerciseCard)}
              </div>
            )}

            {/* Custom exercises below */}
            {customExercises.length > 0 && (
              <div className="mt-12">
                <h3 className="text-lg font-bold text-navy-900 mb-4 flex items-center gap-2">
                  <IconBrain size={20} className="text-gold-500" /> Custom Neuro-Protocols ({customExercises.length})
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {customExercises.map(renderExerciseCard)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Tab: Add Custom ── */}
        {activeTab === "custom" && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border-2 border-navy-100 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gold-50 rounded-xl flex items-center justify-center border border-gold-200"><IconBrain size={22} className="text-gold-500" /></div>
                <div><h3 className="text-navy-900 font-bold text-lg">Add Custom Neuro-Protocol</h3><p className="text-navy-400 text-xs">Create proprietary exercises for SCI, Stroke, PNF protocols</p></div>
              </div>

              {formSuccess && (
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-5">
                  <IconCheckCircle size={18} className="text-emerald-600" />
                  <span className="text-emerald-700 text-sm font-semibold">Exercise created successfully!</span>
                </div>
              )}

              <form onSubmit={handleCreateCustom} className="space-y-4">
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Exercise Title *</label>
                  <input type="text" value={formName} onChange={(e) => setFormName(e.target.value)} required placeholder="e.g. PNF D1 Flexion Pattern" className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all" />
                </div>
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Clinical Description (Sets/Reps/Technique)</label>
                  <textarea value={formDesc} onChange={(e) => setFormDesc(e.target.value)} rows={4} placeholder="Describe the technique, cues, contraindications..." className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-navy-700 text-xs font-bold mb-1.5">Category</label>
                    <select value={formCategory} onChange={(e) => setFormCategory(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 appearance-none">
                      <option>Neuro-Rehab</option><option>PNF Protocols</option><option>Balance Training</option><option>Gait Training</option><option>ADL Training</option><option>Cognitive-Motor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-navy-700 text-xs font-bold mb-1.5">Target Condition</label>
                    <select value={formCondition} onChange={(e) => setFormCondition(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 appearance-none">
                      <option value="">Select condition...</option>
                      {conditionTags.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-navy-700 text-xs font-bold mb-1.5">Sets</label><input type="number" value={formSets} onChange={(e) => setFormSets(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30" /></div>
                  <div><label className="block text-navy-700 text-xs font-bold mb-1.5">Reps</label><input type="number" value={formReps} onChange={(e) => setFormReps(e.target.value)} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30" /></div>
                </div>
                <div>
                  <label className="block text-navy-700 text-xs font-bold mb-1.5">Video URL (YouTube / Vimeo / MP4)</label>
                  <div className="relative">
                    <IconVideo size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
                    <input type="url" value={formVideoUrl} onChange={(e) => setFormVideoUrl(e.target.value)} placeholder="https://youtube.com/watch?v=... or paste MP4 link" className="w-full pl-10 pr-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30" />
                  </div>
                </div>
                <button type="submit" disabled={formSaving || !formName} className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-lg shadow-gold-500/20 disabled:opacity-50 flex items-center justify-center gap-2">
                  {formSaving ? "Saving..." : "Create Custom Exercise"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ── Tab: Assign ── */}
        {activeTab === "assign" && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border-2 border-navy-100 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center border border-navy-100"><IconClinic size={22} className="text-navy-600" /></div>
                <div><h3 className="text-navy-900 font-bold text-lg">Assign to Patient</h3><p className="text-navy-400 text-xs">Selected exercises will appear in the patient&apos;s recovery portal</p></div>
              </div>

              {assignStatus === "done" && (
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-5">
                  <IconCheckCircle size={18} className="text-emerald-600" />
                  <span className="text-emerald-700 text-sm font-semibold">Exercises assigned successfully!</span>
                </div>
              )}

              {assignQueue.length === 0 ? (
                <div className="text-center py-10 bg-navy-50/30 rounded-xl border border-navy-100">
                  <IconSpine size={32} className="text-navy-200 mx-auto mb-3" />
                  <p className="text-navy-400 text-sm">No exercises selected. Go to Browse or Custom tab and click exercises to add them.</p>
                </div>
              ) : (
                <>
                  <div className="space-y-2 mb-6 max-h-[300px] overflow-y-auto pr-1">
                    {assignQueue.map((ex, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-navy-50/50 rounded-xl border border-navy-100">
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded-md ${ex.source === "wger" ? "bg-blue-100 text-blue-700" : "bg-gold-100 text-gold-700"}`}>{ex.source === "wger" ? "API" : "Custom"}</span>
                          <span className="text-sm font-semibold text-navy-900">{ex.name}</span>
                        </div>
                        <button onClick={() => toggleAssign(ex)} className="text-navy-400 hover:text-red-500 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label className="block text-navy-700 text-xs font-bold mb-1.5">Patient Mobile Number</label>
                    <input type="tel" value={assignMobile} onChange={(e) => setAssignMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter 10-digit mobile number" className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30" />
                  </div>
                  <button onClick={handleAssignAll} disabled={assignStatus === "saving" || assignMobile.length < 10} className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-lg shadow-gold-500/20 disabled:opacity-50 flex items-center justify-center gap-2">
                    {assignStatus === "saving" ? "Assigning..." : `Assign ${assignQueue.length} Exercise${assignQueue.length > 1 ? "s" : ""} to Patient`}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
