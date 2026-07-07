"use client";

import { useState, type ReactNode } from "react";
import { useLanguage } from "@/lib/i18n";
import { IconTarget, IconFlame, IconBicep, IconCrown, IconTrophy, IconStar } from "./icons";
import PainSliderModal from "./PainSliderModal"; // प्रोग्रेस स्लाइडर मोडल इम्पोर्ट किया

const badgeIcons: Record<string, ReactNode> = {
  target: <IconTarget size={20} />,
  flame: <IconFlame size={20} />,
  bicep: <IconBicep size={20} />,
  crown: <IconCrown size={20} />,
  trophy: <IconTrophy size={20} />,
  star: <IconStar size={20} />,
};

const badges = [
  { id: 1, name: "First Steps", icon: "target", earned: true, desc: "Complete your first exercise" },
  { id: 2, name: "Week Warrior", icon: "flame", earned: true, desc: "7-day streak achieved" },
  { id: 3, name: "Pain Crusher", icon: "bicep", earned: true, desc: "Complete 50 exercises" },
  { id: 4, name: "Consistency King", icon: "crown", earned: false, desc: "30-day streak" },
  { id: 5, name: "Recovery Master", icon: "trophy", earned: false, desc: "Complete a full program" },
  { id: 6, name: "Social Star", icon: "star", earned: false, desc: "Share progress 5 times" },
];

const todayExercises = [
  { id: 1, name: "Knee Flexion Stretch", nameHi: "घुटने का खिंचाव (फ्लेक्सियन)", duration: "2 min", sets: 3, reps: 10, completed: true, points: 15, youtubeVideoId: "dQw4w9WgXcQ" },
  { id: 2, name: "Quad Strengthening", nameHi: "क्वाड्स को मजबूत करना", duration: "3 min", sets: 3, reps: 12, completed: true, points: 20, youtubeVideoId: "dQw4w9WgXcQ" },
  { id: 3, name: "Hamstring Curl", nameHi: "हैमस्ट्रिंग कर्ल व्यायाम", duration: "2 min", sets: 3, reps: 10, completed: false, points: 15, youtubeVideoId: "dQw4w9WgXcQ" },
  { id: 4, name: "Balance Training", nameHi: "संतुलन (बैलेंस) ट्रेनिंग", duration: "5 min", sets: 2, reps: 30, completed: false, points: 25, youtubeVideoId: "dQw4w9WgXcQ" },
  { id: 5, name: "Cool Down Stretch", nameHi: "कूल डाउन स्ट्रेचिंग", duration: "3 min", sets: 1, reps: 1, completed: false, points: 10, youtubeVideoId: "dQw4w9WgXcQ" },
];

const weeklyProgress = [
  { day: "Mon", completed: 5, total: 5 },
  { day: "Tue", completed: 4, total: 5 },
  { day: "Wed", completed: 5, total: 5 },
  { day: "Thu", completed: 3, total: 5 },
  { day: "Fri", completed: 5, total: 5 },
  { day: "Sat", completed: 2, total: 5 },
  { day: "Sun", completed: 0, total: 5 },
];

export default function PatientPortal() {
  const [selectedExerciseId, setSelectedExerciseId] = useState<number | null>(null);
  const [isPainModalOpen, setIsPainModalOpen] = useState(true); // वीकली स्लाइडर को ऑटो-ओपन रखने के लिए स्टेट
  const { lang, t } = useLanguage();

  const stats = {
    streak: 12,
    points: 1850,
    exercises: 87,
    badgesEarned: 3,
  };

  const completedToday = todayExercises.filter((e) => e.completed).length;
  const totalToday = todayExercises.length;
  const progressPercent = (completedToday / totalToday) * 100;

  return (
    <section id="portal" className="py-20 lg:py-28 bg-gradient-to-b from-navy-50/40 to-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(10,17,40,0.03) 1px, transparent 0)", backgroundSize: "32px 32px" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 shadow-sm border border-navy-100">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            {t("portal.badge")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-5 leading-tight">
            {t("portal.title")} <span className="text-gold-500">{t("portal.title2")}</span>
          </h2>
          <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
            {t("portal.subtitle")}
          </p>
          {/* मैन्युअल रूप से दर्द का स्तर अपडेट करने के लिए क्विक लिंक बटन */}
          <button onClick={() => setIsPainModalOpen(true)} className="mt-4 text-xs font-bold text-gold-600 hover:text-gold-500 underline underline-offset-4">
            {lang === "en" ? "📊 Log current pain level manually" : "📊 अभी अपने दर्द का स्तर लॉग करें"}
          </button>
        </div>

        {/* Portal Preview */}
        <div className="bg-white rounded-3xl border-2 border-navy-100 shadow-xl shadow-navy-900/5 overflow-hidden">
          {/* Portal header */}
          <div className="bg-navy-900 px-6 sm:px-8 py-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-extrabold text-lg font-serif">
                R
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">
                  {lang === "en" ? "Welcome back, Rahul!" : "स्वागत है, राहुल!"}
                </h3>
                <p className="text-navy-300 text-sm">
                  {lang === "en" ? "Knee Recovery Program • Day 12" : "घुटने का रिकवरी प्रोग्राम • दिन 12"}
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-400/30 rounded-xl">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-emerald-300 text-sm font-semibold">
                {lang === "en" ? "On Track" : "सही दिशा में"}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { value: stats.streak, label: t("portal.streak"), icon: "flame", color: "from-orange-500/10 to-orange-50" },
                { value: stats.points.toLocaleString(), label: t("portal.points"), icon: "star", color: "from-gold-500/10 to-gold-50" },
                { value: stats.exercises, label: t("portal.exercises"), icon: "bicep", color: "from-blue-500/10 to-blue-50" },
                { value: `${stats.badgesEarned}/6`, label: t("portal.badges"), icon: "trophy", color: "from-purple-500/10 to-purple-50" },
              ].map((stat) => (
                <div key={stat.label} className={`bg-gradient-to-br ${stat.color} rounded-2xl p-4 border border-navy-100/50`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gold-500">{badgeIcons[stat.icon]}</span>
                    <span className="text-2xl font-extrabold text-navy-900 font-serif">{stat.value}</span>
                  </div>
                  <p className="text-navy-500 text-xs font-semibold uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              {/* Today's exercises */}
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-navy-900 font-bold text-lg">{t("portal.todayexercises")}</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-navy-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all" style={{ width: `${progressPercent}%` }} />
                    </div>
                    <span className="text-navy-500 text-xs font-bold">{completedToday}/{totalToday}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {todayExercises.map((exercise) => (
                    <div
                      key={exercise.id}
                      onClick={() => setSelectedExerciseId(selectedExerciseId === exercise.id ? null : exercise.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedExerciseId === exercise.id
                          ? "border-gold-300 bg-gold-50/30"
                          : exercise.completed
                            ? "border-emerald-200 bg-emerald-50/50"
                            : "border-navy-100 bg-white hover:border-navy-200"
                        }`}
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${exercise.completed ? "bg-emerald-500 text-white" : "bg-navy-100 text-navy-500"}`}>
                              {exercise.completed ? (
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              )}
                            </div>
                            <div>
                              <h5 className={`font-bold text-sm ${exercise.completed ? "text-emerald-700" : "text-navy-900"}`}>
                                {lang === "en" ? exercise.name : exercise.nameHi}
                              </h5>
                              <p className="text-navy-400 text-xs">
                                {exercise.sets} {lang === "en" ? "sets" : "सेट्स"} × {exercise.reps} {lang === "en" ? "reps" : "रेप्स"} • {exercise.duration}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`px-2 py-1 rounded-lg text-xs font-bold ${exercise.completed ? "bg-emerald-100 text-emerald-700" : "bg-gold-100 text-gold-700"}`}>
                              +{exercise.points} pts
                            </span>
                            {!exercise.completed && (
                              <button className="px-3 py-1.5 bg-navy-900 text-white text-xs font-bold rounded-lg hover:bg-navy-800 transition-colors">
                                {t("portal.start")}
                              </button>
                            )}
                          </div>
                        </div>

                        {/* इनलाइन क्लिनिकल प्लेयर मॉड्यूल */}
                        {selectedExerciseId === exercise.id && (
                          <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-navy-200 shadow-inner mt-2 fade-in-up" onClick={(e) => e.stopPropagation()}>
                            <iframe
                              src={`https://www.youtube.com/embed/${exercise.youtubeVideoId}?modestbranding=1&rel=0&showinfo=0&autoplay=1`}
                              title="Clinical Exercise Demonstration"
                              className="absolute inset-0 w-full h-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            ></iframe>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right sidebar */}
              <div className="lg:col-span-5 space-y-6">
                {/* Weekly progress */}
                <div className="bg-navy-50/50 rounded-2xl p-5 border border-navy-100">
                  <h4 className="text-navy-900 font-bold text-sm mb-4">
                    {lang === "en" ? "This Week" : "इस सप्ताह"}
                  </h4>
                  <div className="flex items-end justify-between gap-2 h-24">
                    {weeklyProgress.map((day, i) => (
                      <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-navy-200 rounded-full overflow-hidden" style={{ height: "60px" }}>
                          <div
                            className={`w-full rounded-full transition-all ${i === 6 ? "bg-navy-300" : day.completed === day.total ? "bg-emerald-500" : "bg-gold-400"}`}
                            style={{ height: `${(day.completed / day.total) * 100}%`, marginTop: "auto" }}
                          />
                        </div>
                        <span className={`text-[10px] font-bold ${i === 6 ? "text-navy-400" : "text-navy-600"}`}>{day.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Badges */}
                <div className="bg-white rounded-2xl p-5 border border-navy-100">
                  <h4 className="text-navy-900 font-bold text-sm mb-4">
                    {lang === "en" ? "Your Badges" : "आपके बैज"}
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {badges.map((badge) => (
                      <div
                        key={badge.id}
                        className={`flex flex-col items-center p-3 rounded-xl border text-center transition-all ${badge.earned ? "border-gold-200 bg-gold-50/50" : "border-navy-100 bg-navy-50/30 opacity-50"}`}
                        title={badge.desc}
                      >
                        <span className="text-gold-500 mb-1">{badgeIcons[badge.icon]}</span>
                        <span className={`text-[10px] font-bold ${badge.earned ? "text-navy-700" : "text-navy-400"}`}>
                          {badge.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="#hero-form"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl hover:from-gold-400 hover:to-gold-300 transition-all shadow-xl shadow-gold-500/20 group"
          >
            {lang === "en" ? "Get Your Personal Recovery Portal" : "अपना पर्सनल रिकवरी पोर्टल पाएं"}
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <p className="text-navy-400 text-sm mt-4">
            {lang === "en" ? "Free with all Urban Care+ subscriptions" : "सभी अर्बन केयर+ सब्सक्रिप्शन के साथ मुफ्त"}
          </p>
        </div>
      </div>

      {/* प्रोग्रेस ट्रैकर पॉप-अप मोडल माउंट */}
      <PainSliderModal
        isOpen={isPainModalOpen}
        onClose={() => setIsPainModalOpen(false)}
        patientMobile="9999999999" // प्रोडक्शन में इसे तुम अपने NextAuth Session से डायनामिक कर देना (e.g., session?.user?.mobile)
      />
    </section>
  );
}