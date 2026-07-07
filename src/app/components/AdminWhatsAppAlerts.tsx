"use client";

import { useState, useEffect } from "react";

type Alert = {
    id: number;
    type: "HIGH_PAIN" | "MISSED_HEP";
    patientName: string;
    time: string;
    details: string;
};

export default function AdminWhatsAppAlerts() {
    const [alerts, setAlerts] = useState<Alert[]>([]);

    useEffect(() => {
        // Simulated fetch for recent system alerts
        setAlerts([
            { id: 1, type: "HIGH_PAIN", patientName: "Rajesh Kumar", time: "10 mins ago", details: "Pain score spiked to 9/10 (Stroke Recovery)" },
            { id: 2, type: "MISSED_HEP", patientName: "Aman Singh", time: "1 hour ago", details: "Missed ACL rehab exercises for 2 consecutive days" },
        ]);
    }, []);

    const getAlertIcon = (type: string) => {
        if (type === "HIGH_PAIN") {
            return (
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            );
        }
        return (
            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        );
    };

    return (
        <div className="bg-white p-6 rounded-3xl border border-navy-100 shadow-xl max-w-md">
            <div className="flex items-center justify-between mb-5 border-b border-navy-100 pb-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-navy-50 text-navy-900 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="text-navy-900 font-bold text-sm">System Alerts</h4>
                        <p className="text-navy-400 text-xs">Automated Triage Monitor</p>
                    </div>
                </div>
                <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[10px] font-extrabold rounded-md uppercase tracking-wide border border-red-200">
                    {alerts.length} Action Req
                </span>
            </div>

            <div className="space-y-4">
                {alerts.map((alert) => (
                    <div key={alert.id} className={`p-4 rounded-xl border flex items-start gap-3 transition-all ${alert.type === "HIGH_PAIN" ? "bg-red-50/50 border-red-100" : "bg-amber-50/50 border-amber-100"}`}>
                        <div className="mt-0.5">
                            {getAlertIcon(alert.type)}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-navy-900 font-bold text-sm">{alert.patientName}</span>
                                <span className="text-navy-400 text-[10px] font-semibold">{alert.time}</span>
                            </div>
                            <p className="text-navy-600 text-xs leading-relaxed">{alert.details}</p>
                            <button className="mt-3 text-[10px] font-bold uppercase tracking-wider text-navy-900 bg-white border border-navy-200 px-3 py-1.5 rounded-lg hover:bg-navy-50 transition-colors">
                                Open Patient File
                            </button>
                        </div>
                    </div>
                ))}
                {alerts.length === 0 && (
                    <p className="text-center text-xs text-navy-400 py-4">All patients are stable and compliant.</p>
                )}
            </div>
        </div>
    );
}