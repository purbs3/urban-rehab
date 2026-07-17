"use client";

export default function AdminProgressLogs() {
    const logs = [
        { id: 1, name: "Rahul Kumar", pain: 7, prevPain: 8, streak: "5 Days", date: "Today, 08:30 AM" },
        { id: 2, name: "Amit Singh", pain: 2, prevPain: 2, streak: "12 Days", date: "Yesterday, 09:15 PM" },
    ];

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-navy-50 flex justify-between items-center">
                <h3 className="text-navy-900 font-extrabold text-xl font-serif">Pain & Progress Logs</h3>
                <span className="bg-green-50 text-green-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest">Real-time Sync</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-navy-50/50 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest">
                        <tr>
                            <th className="px-6 py-4">Patient Info</th>
                            <th className="px-6 py-4">Pain Score (1-10)</th>
                            <th className="px-6 py-4">Current Streak</th>
                            <th className="px-6 py-4">Last Logged</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-navy-50 text-sm">
                        {logs.map(log => (
                            <tr key={log.id} className="hover:bg-navy-50/30 transition-colors">
                                <td className="px-6 py-4 font-bold text-navy-900">{log.name}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-1 rounded text-xs font-extrabold text-white ${log.pain > 5 ? 'bg-red-500' : 'bg-green-500'}`}>
                                            {log.pain}/10
                                        </span>
                                        {/* Trend indicator */}
                                        {log.pain < log.prevPain ? (
                                            <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                                        ) : log.pain > log.prevPain ? (
                                            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                                        ) : (
                                            <svg className="w-4 h-4 text-navy-300" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" /></svg>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gold-600 font-extrabold text-xs flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.657 14.828l-4.242-4.243a2 2 0 00-2.829 0l-4.242 4.243a2 2 0 000 2.828l4.242 4.243a2 2 0 002.829 0l4.242-4.243a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M9.879 16.121a3 3 0 104.242-4.242 3 3 0 00-4.242 4.242z" clipRule="evenodd" /></svg>
                                    {log.streak}
                                </td>
                                <td className="px-6 py-4 text-xs font-medium text-navy-400">{log.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}