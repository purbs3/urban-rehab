"use client";

export default function AdminHEPBuilder() {
    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col lg:flex-row min-h-[600px]">
            {/* Left Panel: Select Patient */}
            <div className="w-full lg:w-1/3 bg-navy-50/50 border-r border-navy-100 p-6 flex flex-col gap-6">
                <div>
                    <h3 className="font-extrabold text-navy-900 font-serif text-lg">1. Select Patient</h3>
                    <p className="text-xs text-navy-400 mt-1">Assign routine to active patient.</p>
                </div>
                <select className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500">
                    <option>Rahul Kumar (Lower Back)</option>
                    <option>Amit Singh (ACL Rehab)</option>
                </select>
                <div className="mt-auto pt-6 border-t border-navy-100">
                    <button className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-lg hover:shadow-xl transition-all">
                        Publish & Notify via WhatsApp
                    </button>
                </div>
            </div>

            {/* Right Panel: Select & Configure Exercises */}
            <div className="w-full lg:w-2/3 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-extrabold text-navy-900 font-serif text-lg">2. Build Routine</h3>
                    <button className="text-xs font-bold text-navy-500 bg-navy-50 px-3 py-1.5 rounded-lg hover:bg-navy-100">+ Add Exercise</button>
                </div>

                {/* Selected Exercise Block */}
                <div className="bg-white border border-navy-100 rounded-2xl p-5 shadow-sm mb-4">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h4 className="font-extrabold text-navy-900">Lumbar Extension</h4>
                            <p className="text-[11px] font-bold text-navy-400">Target: Lower Back</p>
                        </div>
                        <button className="text-red-400 hover:text-red-600"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-[10px] font-extrabold text-navy-400 uppercase">Sets</label>
                            <input type="number" defaultValue={3} className="w-full mt-1 bg-navy-50 border border-navy-100 rounded-lg px-3 py-2 text-sm font-bold focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-extrabold text-navy-400 uppercase">Reps / Hold(s)</label>
                            <input type="number" defaultValue={10} className="w-full mt-1 bg-navy-50 border border-navy-100 rounded-lg px-3 py-2 text-sm font-bold focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-extrabold text-navy-400 uppercase">Frequency</label>
                            <select className="w-full mt-1 bg-navy-50 border border-navy-100 rounded-lg px-3 py-2 text-sm font-bold focus:outline-none">
                                <option>2x Daily</option>
                                <option>1x Daily</option>
                            </select>
                        </div>
                    </div>
                </div>
                {/* Add more blocks dynamically later */}
            </div>
        </div>
    );
}