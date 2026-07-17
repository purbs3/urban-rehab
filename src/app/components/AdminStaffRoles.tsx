"use client";

import { useState, useEffect, useCallback } from "react";

type Staff = {
    id: number;
    name: string;
    mobile: string;
    role: string;
    createdAt: string;
};

export default function AdminStaffRoles() {
    const [staffList, setStaffList] = useState<Staff[]>([]);
    const [loading, setLoading] = useState(true);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: "", mobile: "", password: "", role: "doctor" });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const fetchStaff = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/staff");
            const data = await res.json();
            if (data.success) setStaffList(data.data);
        } catch (err) {
            console.error("Failed to load staff", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStaff();
    }, [fetchStaff]);

    const handleAddStaff = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            const res = await fetch("/api/admin/staff", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const data = await res.json();

            if (data.success) {
                setIsModalOpen(false);
                setFormData({ name: "", mobile: "", password: "", role: "doctor" });
                fetchStaff();
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError("Server error. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number, name: string) => {
        if (!window.confirm(`Are you sure you want to revoke access for ${name}?`)) return;

        try {
            const res = await fetch(`/api/admin/staff?id=${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) fetchStaff();
        } catch (err) {
            console.error(err);
        }
    };

    // रोल के हिसाब से बैज का रंग और नाम तय करना
    const getRoleBadge = (role: string) => {
        switch (role) {
            case "doctor": return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>Doctor / Physio</span>;
            case "manager": return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gold-50 text-gold-700 border border-gold-200 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>Manager</span>;
            case "receptionist": return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-extrabold rounded-lg uppercase tracking-wider"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>Front Desk</span>;
            default: return <span className="px-2.5 py-1 bg-navy-50 text-navy-700 border border-navy-200 text-[10px] font-extrabold rounded-lg uppercase tracking-wider">{role}</span>;
        }
    };

    return (
        <div className="space-y-6">
            {/* 🟢 TOP ACTION BAR */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <div>
                    <h2 className="text-xl font-extrabold text-navy-900 font-serif">Clinic Team & Staff Access</h2>
                    <p className="text-sm text-navy-400 mt-1">Manage logins and permissions for NPRC Global staff.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-navy-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-gold-500 hover:text-navy-900 transition-colors shadow-lg shadow-navy-900/20">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                    Add Staff Member
                </button>
            </div>

            {/* 🟢 TABLE SECTION */}
            <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                <div className="overflow-x-auto min-h-[300px]">
                    {loading ? (
                        <div className="flex justify-center items-center h-[300px]"><span className="text-navy-400 text-xs font-bold uppercase tracking-widest">Loading Staff Data...</span></div>
                    ) : staffList.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-[300px] text-navy-400">
                            <div className="w-16 h-16 mb-4 bg-navy-50 rounded-2xl flex items-center justify-center border border-navy-100">
                                <svg className="w-8 h-8 text-navy-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <span className="text-sm font-bold text-navy-500">No staff members found.</span>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-navy-50/30 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-navy-50">
                                    <th className="px-6 py-4">Staff Member</th>
                                    <th className="px-6 py-4">Contact (Login ID)</th>
                                    <th className="px-6 py-4">System Role</th>
                                    <th className="px-6 py-4">Joined Date</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-navy-50/50 text-sm">
                                {staffList.map((staff) => (
                                    <tr key={staff.id} className="hover:bg-navy-50/40 transition-colors group">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center text-navy-600 font-bold font-serif shadow-inner">
                                                {staff.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="font-extrabold text-navy-900 group-hover:text-gold-600 transition-colors">{staff.name}</div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs font-bold text-navy-600">{staff.mobile}</td>
                                        <td className="px-6 py-4">{getRoleBadge(staff.role)}</td>
                                        <td className="px-6 py-4 text-xs font-medium text-navy-400">
                                            {new Date(staff.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => handleDelete(staff.id, staff.name)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Revoke Access">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* 🟢 ADD STAFF MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="bg-navy-900 p-6 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-extrabold text-white font-serif">Add Staff Member</h2>
                                <p className="text-navy-300 text-xs mt-1">Create a new login for your clinic team</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="text-navy-300 hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <form onSubmit={handleAddStaff} className="p-6 space-y-5">
                            {error && (
                                <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-lg border border-red-100">{error}</div>
                            )}

                            <div>
                                <label className="block text-xs font-extrabold text-navy-400 uppercase tracking-wider mb-2">Full Name</label>
                                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gold-500" placeholder="e.g. Dr. Disha Kene" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-extrabold text-navy-400 uppercase tracking-wider mb-2">Mobile (Login ID)</label>
                                    <input type="tel" required value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gold-500" placeholder="10 digits" />
                                </div>
                                <div>
                                    <label className="block text-xs font-extrabold text-navy-400 uppercase tracking-wider mb-2">Password</label>
                                    <input type="text" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gold-500" placeholder="Set password" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-extrabold text-navy-400 uppercase tracking-wider mb-2">Assign Role</label>
                                <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full px-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gold-500 appearance-none text-navy-900">
                                    <option value="doctor">Doctor / Physiotherapist</option>
                                    <option value="manager">Clinic Manager</option>
                                    <option value="receptionist">Front Desk / Receptionist</option>
                                </select>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3.5 bg-navy-50 text-navy-600 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-navy-100 transition-colors">Cancel</button>
                                <button type="submit" disabled={saving} className="flex-1 py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all disabled:opacity-70 flex justify-center items-center">
                                    {saving ? "Saving..." : "Save & Assign"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}