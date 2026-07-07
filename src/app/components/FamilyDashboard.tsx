"use client";

import { useState, type ReactNode } from "react";
import { IconBicep, IconTrendDown, IconMoodHappy, IconStethoscope, IconKnee, IconFlame, IconStar, IconTarget, IconFamily, IconChart, IconPill, IconClock, IconCalendar, IconCheckCircle, IconAlarm } from "./icons";
const fdIcons: Record<string, ReactNode> = {
  bicep: <IconBicep size={18} className="text-blue-500" />, trend: <IconTrendDown size={18} className="text-emerald-500" />,
  mood: <IconMoodHappy size={18} className="text-amber-500" />, stethoscope: <IconStethoscope size={18} className="text-navy-500" />,
  knee: <IconKnee size={18} className="text-blue-500" />, flame: <IconFlame size={18} className="text-orange-500" />,
  star: <IconStar size={18} className="text-gold-500" />, target: <IconTarget size={18} className="text-purple-500" />,
};

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const painLevels = [6, 5, 7, 4, 3, 4, 3];
const moodLevels = [3, 4, 3, 5, 6, 5, 7];
const exercisesDone = [4, 5, 3, 5, 5, 4, 0];

const recentActivities = [
  { time: "Today, 9:30 AM", text: "Completed Morning Stretching (15 min)", type: "exercise", icon: "bicep" },
  { time: "Today, 8:00 AM", text: "Pain Level: 3/10 — Improving", type: "pain", icon: "trend" },
  { time: "Today, 7:45 AM", text: "Mood: Feeling Positive", type: "mood", icon: "mood" },
  { time: "Yesterday, 6:00 PM", text: "Dr. Sinha reviewed progress — On Track", type: "review", icon: "stethoscope" },
  { time: "Yesterday, 10:00 AM", text: "Completed Knee Flexion Set (3x10)", type: "exercise", icon: "knee" },
];

const medications = [
  { name: "Methylcobalamin", time: "8:00 AM", taken: true },
  { name: "Gabapentin 300mg", time: "1:00 PM", taken: true },
  { name: "Calcium + Vit D", time: "8:00 PM", taken: false },
];

export default function FamilyDashboard() {
  const [messageOpen, setMessageOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  return (
    <section id="family-dashboard" className="py-20 lg:py-28 bg-gradient-to-b from-white via-navy-50/30 to-white relative overflow-hidden">
      {/* Background dots */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(10,17,40,0.04) 1px, transparent 0)", backgroundSize: "28px 28px" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 shadow-sm border border-navy-100">
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
            Family Caregiver Portal
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-5 leading-tight">
            Stay Connected to <span className="text-gold-500">Recovery</span>
          </h2>
          <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
            A purpose-built dashboard for family members of neuro-rehab patients. Track daily progress, pain levels, mood, exercises, and communicate directly with the care team.
          </p>
        </div>

        {/* Dashboard */}
        <div className="bg-white rounded-3xl border-2 border-navy-100 shadow-xl shadow-navy-900/[0.04] overflow-hidden">
          {/* Dashboard header */}
          <div className="bg-navy-900 px-6 sm:px-8 py-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/25"><IconFamily size={26} /></div>
                <div>
                  <h3 className="text-white font-extrabold text-lg">Ramesh Kumar&apos;s Recovery</h3>
                  <p className="text-navy-300 text-sm">Stroke Recovery Program • Day 12 of 15 • <span className="text-emerald-400 font-semibold">On Track</span></p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setMessageOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-bold text-xs rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-md shadow-gold-500/20">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                  Quick Message to Physio
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* ─── Stats cards ─── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Today's Pain", value: "3/10", sub: "↓ 50% from Day 1", icon: "trend", color: "from-emerald-500/10 to-emerald-50", subColor: "text-emerald-600" },
                { label: "Mood Score", value: "7/10", sub: "Feeling positive", icon: "mood", color: "from-amber-500/10 to-amber-50", subColor: "text-amber-600" },
                { label: "Exercises Today", value: "3/5", sub: "2 remaining", icon: "bicep", color: "from-blue-500/10 to-blue-50", subColor: "text-blue-600" },
                { label: "Overall Progress", value: "78%", sub: "Recovery on track", icon: "target", color: "from-purple-500/10 to-purple-50", subColor: "text-purple-600" },
              ].map((s) => (
                <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-5 border border-navy-100/50`}>
                  <div className="flex items-center justify-between mb-2">
                    <span>{fdIcons[s.icon]}</span>
                  </div>
                  <p className="text-2xl font-extrabold text-navy-900 font-serif">{s.value}</p>
                  <p className="text-navy-600 text-xs font-semibold mt-0.5">{s.label}</p>
                  <p className={`text-[11px] font-semibold mt-1 ${s.subColor}`}>{s.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              {/* ─── Charts ─── */}
              <div className="lg:col-span-7 space-y-6">
                {/* Weekly trend - Pain & Mood */}
                <div className="bg-navy-50/50 rounded-2xl p-5 border border-navy-100">
                  <h4 className="text-navy-900 font-bold text-sm mb-5 flex items-center gap-2">
                    Weekly Trend
                    <span className="ml-auto flex items-center gap-3 text-[10px]">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 bg-red-400 rounded-full" />Pain</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-400 rounded-full" />Mood</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 bg-blue-400 rounded-full" />Exercises</span>
                    </span>
                  </h4>
                  <div className="flex items-end justify-between gap-2" style={{ height: "140px" }}>
                    {weekDays.map((day, i) => (
                      <div key={day} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full flex items-end justify-center gap-0.5" style={{ height: "110px" }}>
                          <div className="w-2.5 bg-red-400/80 rounded-t-sm transition-all" style={{ height: `${painLevels[i] * 11}px` }} title={`Pain: ${painLevels[i]}/10`} />
                          <div className="w-2.5 bg-emerald-400/80 rounded-t-sm transition-all" style={{ height: `${moodLevels[i] * 11}px` }} title={`Mood: ${moodLevels[i]}/10`} />
                          <div className="w-2.5 bg-blue-400/80 rounded-t-sm transition-all" style={{ height: `${exercisesDone[i] * 16}px` }} title={`Exercises: ${exercisesDone[i]}/5`} />
                        </div>
                        <span className={`text-[10px] font-bold ${i === 6 ? "text-navy-300" : "text-navy-600"}`}>{day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Medications */}
                <div className="bg-white rounded-2xl p-5 border border-navy-100">
                  <h4 className="text-navy-900 font-bold text-sm mb-4 flex items-center gap-2">Today&apos;s Medications</h4>
                  <div className="space-y-3">
                    {medications.map((med) => (
                      <div key={med.name} className={`flex items-center justify-between p-3 rounded-xl border ${med.taken ? "border-emerald-200 bg-emerald-50/40" : "border-amber-200 bg-amber-50/40"}`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${med.taken ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"}`}>
                            {med.taken ? <IconCheckCircle size={16} className="text-emerald-600" /> : <IconAlarm size={16} className="text-amber-600" />}
                          </div>
                          <div>
                            <p className="text-navy-900 font-semibold text-sm">{med.name}</p>
                            <p className="text-navy-400 text-xs">{med.time}</p>
                          </div>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded-lg ${med.taken ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                          {med.taken ? "Taken" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ─── Activity Feed ─── */}
              <div className="lg:col-span-5">
                <div className="bg-white rounded-2xl p-5 border border-navy-100 h-full">
                  <h4 className="text-navy-900 font-bold text-sm mb-4 flex items-center gap-2">Activity Feed</h4>
                  <div className="space-y-4">
                    {recentActivities.map((a, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-9 h-9 bg-navy-50 rounded-xl flex items-center justify-center border border-navy-100">{fdIcons[a.icon]}</div>
                          {i < recentActivities.length - 1 && <div className="w-px h-full bg-navy-100 mt-1" />}
                        </div>
                        <div className="pb-4">
                          <p className="text-navy-800 text-sm font-semibold leading-snug">{a.text}</p>
                          <p className="text-navy-400 text-[11px] mt-0.5">{a.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Next session */}
                  <div className="mt-4 p-4 bg-gold-50/60 border border-gold-200/50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <IconCalendar size={16} className="text-gold-500" />
                      <h5 className="text-navy-900 font-bold text-sm">Next Session</h5>
                    </div>
                    <p className="text-navy-700 text-xs font-semibold">Tomorrow, 10:00 AM — Home Visit</p>
                    <p className="text-navy-500 text-xs">Therapist: Dr. Amit Kumar</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Quick Message Modal ─── */}
        {messageOpen && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center px-4 backdrop-in" onClick={() => { setMessageOpen(false); setMessageSent(false); }}>
            <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" />
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 modal-in" onClick={(e) => e.stopPropagation()}>
              {!messageSent ? (
                <>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center text-gold-400"><IconStethoscope size={20} /></div>
                    <div>
                      <h4 className="text-navy-900 font-bold text-base">Message to Physiotherapist</h4>
                      <p className="text-navy-400 text-xs">Dr. Amit Kumar • Usually responds within 30 mins</p>
                    </div>
                  </div>
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type your message or concern here..." rows={4} className="w-full px-4 py-3 bg-navy-50/60 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all resize-none mb-4" />
                  <div className="flex gap-3">
                    <button onClick={() => { setMessageOpen(false); setMessage(""); }} className="flex-1 py-3 border border-navy-200 text-navy-700 font-bold text-sm rounded-xl hover:bg-navy-50 transition-all">Cancel</button>
                    <button onClick={() => setMessageSent(true)} disabled={!message.trim()} className="flex-[2] py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-bold text-sm rounded-xl disabled:opacity-40 hover:from-gold-400 hover:to-gold-300 transition-all">Send Message</button>
                  </div>
                </>
              ) : (
                <div className="text-center py-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center "><IconCheckCircle size={32} className="text-emerald-600" /></div>
                  <h4 className="text-navy-900 font-bold text-lg mb-1">Message Sent!</h4>
                  <p className="text-navy-500 text-sm mb-5">Dr. Kumar will respond within 30 minutes.</p>
                  <button onClick={() => { setMessageOpen(false); setMessageSent(false); setMessage(""); }} className="px-6 py-2.5 bg-navy-900 text-white font-bold text-sm rounded-xl">Close</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
