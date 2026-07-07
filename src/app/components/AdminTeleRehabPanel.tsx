"use client";

import React from "react";

export default function AdminTeleRehabPanel() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-navy-100">
            <div className="flex items-center gap-3 mb-4">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <h2 className="text-lg font-bold text-navy-900">Live Tele-Rehab Status</h2>
            </div>
            <p className="text-sm text-navy-500">No active video consultations at the moment.</p>
        </div>
    );
}