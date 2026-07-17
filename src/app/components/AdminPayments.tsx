"use client";
import { useState, useEffect } from "react";

export default function AdminPayments() {
    const [payments, setPayments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/admin/payments").then(res => res.json()).then(data => {
            if (data.success) setPayments(data.data);
            setLoading(false);
        });
    }, []);

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-navy-50 flex justify-between items-center">
                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Transactions & Invoices</h3>
                <button className="p-2 bg-navy-50 rounded-lg text-navy-600 hover:text-navy-900">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </button>
            </div>
            <div className="overflow-x-auto min-h-[300px]">
                {loading ? (
                    <div className="flex justify-center items-center h-40"><span className="text-navy-400 text-xs font-bold uppercase">Loading...</span></div>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-navy-50/50 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest">
                            <tr><th className="px-6 py-4">Transaction ID</th><th className="px-6 py-4">Amount</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Date</th></tr>
                        </thead>
                        <tbody className="divide-y divide-navy-50/50 text-sm">
                            {payments.map(pay => (
                                <tr key={pay.id} className="hover:bg-navy-50/40">
                                    <td className="px-6 py-4 font-mono text-xs font-bold text-navy-900">{pay.razorpayOrderId || `TXN-OFFLINE-${pay.id}`}</td>
                                    <td className="px-6 py-4 font-mono font-bold text-green-600">₹{pay.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-[10px] font-extrabold uppercase rounded-md ${pay.paymentStatus === 'successful' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-600'}`}>{pay.paymentStatus}</span>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-medium text-navy-400">{new Date(pay.createdAt).toLocaleDateString('en-IN')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}