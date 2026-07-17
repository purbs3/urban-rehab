"use client";

import { useState, useEffect, useCallback } from "react";

type Appointment = {
    id: number;
    mobile: string;
    mode: string;
    date: string;
    time: string;
    status: string;
    location: string;
    amount: string;
    paymentStatus: string;
    createdAt: string;
};

export default function AdminAppointments() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    // Edit Modal State
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
    const [editStatus, setEditStatus] = useState("");
    const [editPaymentStatus, setEditPaymentStatus] = useState("");
    const [saving, setSaving] = useState(false);

    const fetchAppointments = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/appointments");
            const data = await res.json();
            if (data.success) setAppointments(data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAppointments();
    }, [fetchAppointments]);

    const handleEditClick = (appt: Appointment) => {
        setSelectedAppt(appt);
        setEditStatus(appt.status);
        setEditPaymentStatus(appt.paymentStatus || "pending");
        setIsEditModalOpen(true);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAppt) return;
        setSaving(true);

        try {
            const res = await fetch("/api/admin/appointments", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    appointmentId: selectedAppt.id,
                    status: editStatus,
                    paymentStatus: editPaymentStatus,
                }),
            });
            const data = await res.json();
            if (data.success) {
                setIsEditModalOpen(false);
                fetchAppointments(); // टेबल रिफ्रेश करें
            }
        } catch (err) {
            console.error("Update failed", err);
        } finally {
            setSaving(false);
        }
    };

    const getModeBadge = (mode: string) => {
        if (mode === "home") return <span className="px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-extrabold rounded-lg uppercase">Home Visit</span>;
        if (mode === "online") return <span className="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-extrabold rounded-lg uppercase">Tele-Rehab</span>;
        return <span className="px-2.5 py-1 bg-gold-50 text-gold-700 border border-gold-200 text-[10px] font-extrabold rounded-lg uppercase">Clinic</span>;
    };

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col">
            <div className="p-5 lg:p-6 border-b border-navy-50 flex items-center justify-between">
                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Appointments & Payments</h3>
                <button onClick={fetchAppointments} className="p-2 text-navy-400 hover:text-navy-900 transition-colors bg-navy-50 rounded-xl">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                </button>
            </div>

            <div className="overflow-x-auto min-h-[320px]">
                {loading ? (
                    <div className="flex justify-center items-center h-[320px]"><span className="text-navy-400 text-xs font-bold uppercase tracking-widest">Loading...</span></div>
                ) : (
                    <div className="min-w-[800px]">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-navy-50/30 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-navy-50">
                                    <th className="px-6 py-4">Patient Mobile</th>
                                    <th className="px-6 py-4">Date & Time</th>
                                    <th className="px-6 py-4">Consultation Mode</th>
                                    <th className="px-6 py-4">Payment</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-navy-50/50 text-sm">
                                {appointments.map((appt) => (
                                    <tr key={appt.id} className="hover:bg-navy-50/40 transition-colors group">
                                        <td className="px-6 py-4 font-extrabold text-navy-900">{appt.mobile}</td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-navy-700">{new Date(appt.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
                                            <div className="text-[11px] text-navy-400 font-medium">{appt.time}</div>
                                        </td>
                                        <td className="px-6 py-4">{getModeBadge(appt.mode)}</td>
                                        <td className="px-6 py-4">
                                            {appt.paymentStatus === 'successful' ? (
                                                <span className="text-green-600 font-extrabold text-xs flex items-center gap-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Paid (₹{appt.amount})</span>
                                            ) : (
                                                <span className="text-orange-500 font-extrabold text-xs flex items-center gap-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Pending</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-xs font-bold ${appt.status === 'confirmed' ? 'text-blue-600' : appt.status === 'completed' ? 'text-green-600' : 'text-navy-400'}`}>
                                                {appt.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => handleEditClick(appt)} className="px-4 py-1.5 bg-navy-50 text-navy-600 hover:bg-gold-400 hover:text-navy-900 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-colors">
                                                Edit / Audit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Edit / Audit Modal */}
            {isEditModalOpen && selectedAppt && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden">
                        <div className="bg-navy-900 p-5 flex justify-between items-center">
                            <h2 className="text-lg font-extrabold text-white font-serif">Audit Appointment</h2>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-navy-300 hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
                        </div>
                        <form onSubmit={handleUpdate} className="p-6 space-y-5">
                            <div>
                                <label className="block text-xs font-extrabold text-navy-400 uppercase tracking-wider mb-2">Booking Status</label>
                                <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)} className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500">
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-extrabold text-navy-400 uppercase tracking-wider mb-2">Payment Status</label>
                                <select value={editPaymentStatus} onChange={(e) => setEditPaymentStatus(e.target.value)} className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-bold text-navy-900 focus:outline-none focus:border-gold-500">
                                    <option value="pending">Pending</option>
                                    <option value="successful">Paid / Successful</option>
                                    <option value="failed">Failed / Refunded</option>
                                </select>
                            </div>
                            <div className="pt-2">
                                <button type="submit" disabled={saving} className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all disabled:opacity-70">
                                    {saving ? "Saving Changes..." : "Update Record"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}