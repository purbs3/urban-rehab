"use client";

export default function AdminExerciseLibrary() {
    const exercises = [
        { id: 1, title: "Lumbar Extension", part: "Lower Back", diff: "Easy", video: "YT-123" },
        { id: 2, title: "Rotator Cuff Isometric", part: "Shoulder", diff: "Medium", video: "YT-456" },
        { id: 3, title: "ACL Rehab: Straight Leg", part: "Knee", diff: "Hard", video: "YT-789" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-navy-900 font-extrabold text-xl font-serif">Clinical Exercise Library</h3>
                <button className="px-4 py-2 bg-navy-900 text-white font-bold text-xs rounded-xl hover:bg-gold-500 hover:text-navy-900 transition-colors flex gap-2 items-center">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg> Add Exercise
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exercises.map(ex => (
                    <div key={ex.id} className="bg-white rounded-2xl border border-navy-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden group">
                        <div className="h-32 bg-navy-50 flex items-center justify-center relative overflow-hidden">
                            <svg className="w-10 h-10 text-navy-200 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                        </div>
                        <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-extrabold text-navy-900">{ex.title}</h4>
                                <span className="text-[9px] font-bold uppercase tracking-widest bg-navy-50 text-navy-500 px-2 py-1 rounded">{ex.diff}</span>
                            </div>
                            <p className="text-xs text-navy-400 font-bold flex items-center gap-1">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> {ex.part}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}