"use client";
import { useState, useEffect } from "react";

export default function AdminSubscriptions() {
    const [subs, setSubs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/admin/subscriptions").then(res => res.json()).then(data => {
            if (data.success) setSubs(data.data);
            setLoading(false);
        });
    }, []);

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-navy-50 flex justify-between items-center">
                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Urban Care+ Members</h3>
            </div>
            <div className="overflow-x-auto min-h-[300px]">
                {loading ? (
                    <div className="flex justify-center items-center h-40"><span className="text-navy-400 text-xs font-bold uppercase">Loading...</span></div>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-navy-50/50 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest">
                            <tr><th className="px-6 py-4">User ID</th><th className="px-6 py-4">Plan</th><th className="px-6 py-4">Cycle</th><th className="px-6 py-4">Status</th></tr>
                        </thead>
                        <tbody className="divide-y divide-navy-50/50 text-sm">
                            {subs.map(sub => (
                                <tr key={sub.id} className="hover:bg-navy-50/40">
                                    <td className="px-6 py-4 font-extrabold text-navy-900">{sub.userId}</td>
                                    <td className="px-6 py-4 font-bold text-gold-600">{sub.plan.toUpperCase()}</td>
                                    <td className="px-6 py-4 text-xs font-medium text-navy-600">{sub.billingCycle}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-[10px] font-extrabold uppercase rounded-md ${sub.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>{sub.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}