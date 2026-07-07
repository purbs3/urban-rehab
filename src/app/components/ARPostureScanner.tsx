"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { IconMobile, IconBrain, IconChart, IconPill } from "./icons";

const stepIcons: Record<string, ReactNode> = {
  mobile: <IconMobile size={22} className="text-gold-400" />,
  brain: <IconBrain size={22} className="text-gold-400" />,
  chart: <IconChart size={22} className="text-gold-400" />,
  pill: <IconPill size={22} className="text-gold-400" />,
};

const joints = [
  { id: "head", x: 50, y: 8, label: "Head Tilt", angle: "2.3°", status: "good" },
  { id: "lshoulder", x: 35, y: 22, label: "L. Shoulder", angle: "4.1°", status: "warn" },
  { id: "rshoulder", x: 65, y: 21, label: "R. Shoulder", angle: "1.2°", status: "good" },
  { id: "spine-t", x: 50, y: 30, label: "T-Spine", angle: "8.7°", status: "danger" },
  { id: "spine-l", x: 50, y: 45, label: "L-Spine", angle: "12.4°", status: "danger" },
  { id: "lhip", x: 40, y: 55, label: "L. Hip", angle: "3.8°", status: "warn" },
  { id: "rhip", x: 60, y: 55, label: "R. Hip", angle: "2.1°", status: "good" },
  { id: "lknee", x: 38, y: 72, label: "L. Knee", angle: "5.6°", status: "warn" },
  { id: "rknee", x: 62, y: 72, label: "R. Knee", angle: "1.8°", status: "good" },
  { id: "lankle", x: 36, y: 90, label: "L. Ankle", angle: "2.2°", status: "good" },
  { id: "rankle", x: 64, y: 90, label: "R. Ankle", angle: "1.5°", status: "good" },
];

const skeletonLines: [string, string][] = [
  ["head", "lshoulder"], ["head", "rshoulder"],
  ["lshoulder", "rshoulder"],
  ["lshoulder", "spine-t"], ["rshoulder", "spine-t"],
  ["spine-t", "spine-l"],
  ["spine-l", "lhip"], ["spine-l", "rhip"],
  ["lhip", "rhip"],
  ["lhip", "lknee"], ["rhip", "rknee"],
  ["lknee", "lankle"], ["rknee", "rankle"],
];

const riskFactors = [
  { label: "Forward Head Posture", score: 72, severity: "moderate" },
  { label: "Thoracic Kyphosis", score: 85, severity: "high" },
  { label: "Lumbar Lordosis", score: 88, severity: "high" },
  { label: "Shoulder Asymmetry", score: 45, severity: "low" },
  { label: "Pelvic Tilt", score: 62, severity: "moderate" },
  { label: "Knee Valgus", score: 38, severity: "low" },
];

export default function ARPostureScanner() {
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [selectedJoint, setSelectedJoint] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  // ─── कैमरा के लिए नई स्टेट्स और रेफ ───
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(false);

  // कैमरा चालू करने का फंक्शन
  const startCameraAndScan = async () => {
    setCameraError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" } // मोबाइल पर फ्रंट कैमरा इस्तेमाल करेगा
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);

      // कैमरा चालू होने के बाद स्कैनिंग एनीमेशन शुरू करें
      setScanning(true);
      setScanned(false);
      setScore(0);
    } catch (err) {
      console.error("Camera access denied or error:", err);
      setCameraError(true);
    }
  };

  // स्कैनिंग टाइमर (कैमरा चालू रहने पर 4 सेकंड बाद रिज़ल्ट)
  useEffect(() => {
    if (scanning && cameraActive) {
      const t = setTimeout(() => {
        setScanning(false);
        setScanned(true);
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [scanning, cameraActive]);

  // रिज़ल्ट स्कोर एनीमेशन
  useEffect(() => {
    if (scanned) {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        if (current > 85) { clearInterval(interval); }
        setScore(current);
      }, 18);
      return () => clearInterval(interval);
    }
  }, [scanned]);

  // जब कंपोनेंट अनमाउंट हो, तो कैमरा बंद कर दें (Memory Leak रोकने के लिए)
  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const getJoint = (id: string) => joints.find((j) => j.id === id)!;

  return (
    <section id="ar-scanner" className="py-20 lg:py-28 bg-navy-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/[0.02] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "linear-gradient(rgba(231,191,63,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(231,191,63,.12) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/[0.08] border border-gold-400/20 text-gold-400 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 shimmer-gold">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            AR Posture Analysis
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-white mb-5 leading-tight">
            AI-Powered <span className="text-gold-gradient">Posture Scanner</span>
          </h2>
          <p className="text-navy-300/80 text-base sm:text-lg leading-relaxed">
            Our AR technology maps 11 body joints in real-time using your camera, detects postural deviations, and generates a personalized risk score.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* ─── AR Scanner Display ─── */}
          <div className="lg:col-span-5">
            <div className="relative bg-navy-900 rounded-3xl border border-navy-700/50 overflow-hidden shadow-2xl shadow-navy-950/50" style={{ aspectRatio: "9/16", maxHeight: "620px" }}>
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-navy-950 rounded-b-2xl z-20" />

              {/* ─── Live Camera Feed ─── */}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${cameraActive ? 'opacity-100' : 'opacity-0'} z-0`}
                style={{ transform: 'scaleX(-1)' }} // मिरर इफ़ेक्ट के लिए
              />

              {/* कैमरा एरर मैसेज */}
              {cameraError && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-navy-900/90 text-center p-6">
                  <svg className="w-10 h-10 text-red-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  <p className="text-white text-sm font-bold">Camera Access Denied</p>
                  <p className="text-navy-400 text-xs mt-1">Please allow camera permissions in your browser to use the AR Scanner.</p>
                </div>
              )}

              {/* Scan line */}
              {scanning && (
                <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent z-10 scan-line" />
              )}

              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-[0.05] z-[1]" style={{ backgroundImage: "linear-gradient(rgba(231,191,63,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(231,191,63,.4) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

              {/* Corner brackets */}
              {["top-4 left-4", "top-4 right-4 rotate-90", "bottom-4 left-4 -rotate-90", "bottom-4 right-4 rotate-180"].map((pos, i) => (
                <div key={i} className={`absolute ${pos} w-8 h-8 z-10`}>
                  <div className="w-full h-0.5 bg-gold-400/60" />
                  <div className="w-0.5 h-full bg-gold-400/60" />
                </div>
              ))}

              {/* Skeleton overlay */}
              <svg className="absolute inset-0 w-full h-full z-[5]" viewBox="0 0 100 100" preserveAspectRatio="none">
                {(scanned || scanning) && skeletonLines.map(([a, b], i) => {
                  const ja = getJoint(a);
                  const jb = getJoint(b);
                  return (
                    <line key={i} x1={ja.x} y1={ja.y} x2={jb.x} y2={jb.y}
                      stroke="rgba(231,191,63,0.6)" strokeWidth="0.5"
                      strokeDasharray={scanning ? "2 2" : "none"}
                      className={scanning ? "animate-pulse" : ""}
                    />
                  );
                })}
              </svg>

              {/* Joint markers */}
              {(scanned || scanning) && joints.map((j) => (
                <button
                  key={j.id}
                  onClick={() => scanned && setSelectedJoint(selectedJoint === j.id ? null : j.id)}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${j.x}%`, top: `${j.y}%` }}
                  disabled={!scanned}
                >
                  <span className={`block w-3 h-3 rounded-full border-2 transition-all ${scanned
                      ? j.status === "danger" ? "bg-red-500 border-red-300 joint-pulse" :
                        j.status === "warn" ? "bg-amber-400 border-amber-300 joint-pulse" :
                          "bg-emerald-400 border-emerald-300"
                      : "bg-gold-400/80 border-gold-300/60 animate-pulse"
                    } ${selectedJoint === j.id ? "scale-150 ring-2 ring-white/30" : "hover:scale-125"}`} />
                  {/* Tooltip */}
                  {scanned && (
                    <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-navy-800/95 border border-navy-600/50 rounded-lg text-[9px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                      {j.label}: {j.angle}
                    </span>
                  )}
                </button>
              ))}

              {/* अगर कैमरा एक्टिव नहीं है, तो डमी सिलुएट दिखाएँ */}
              {!cameraActive && !cameraError && (
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] z-0">
                  <svg viewBox="0 0 120 300" className="h-[80%]" fill="rgba(231,191,63,0.5)" stroke="rgba(231,191,63,0.3)" strokeWidth="0.5">
                    <ellipse cx="60" cy="30" rx="18" ry="22" />
                    <rect x="40" y="50" width="40" height="70" rx="8" />
                    <rect x="20" y="55" width="20" height="55" rx="6" />
                    <rect x="80" y="55" width="20" height="55" rx="6" />
                    <rect x="38" y="120" width="18" height="75" rx="6" />
                    <rect x="64" y="120" width="18" height="75" rx="6" />
                    <rect x="36" y="195" width="14" height="70" rx="5" />
                    <rect x="70" y="195" width="14" height="70" rx="5" />
                  </svg>
                </div>
              )}

              {/* Top status bar */}
              <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-navy-900/80 backdrop-blur-sm border border-navy-700/50 rounded-lg">
                  <span className={`w-2 h-2 rounded-full ${scanning ? "bg-gold-400 animate-pulse" : scanned ? "bg-emerald-400" : "bg-navy-500"}`} />
                  <span className="text-[10px] font-bold text-white">{scanning ? "Live Scanning..." : scanned ? "Analysis Complete" : "Camera Ready"}</span>
                </div>
                <div className="px-2 py-1 bg-navy-900/80 backdrop-blur-sm border border-navy-700/50 rounded-lg text-[10px] font-bold text-gold-400">
                  11 Joints
                </div>
              </div>

              {/* Bottom CTA inside phone */}
              <div className="absolute bottom-4 left-4 right-4 z-10">
                {!scanned ? (
                  <button onClick={startCameraAndScan} disabled={scanning} className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-gold-500/30">
                    {scanning ? (
                      <><svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Analyzing Posture...</>
                    ) : (
                      <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>Start Live AR Scan</>
                    )}
                  </button>
                ) : (
                  <div className="bg-navy-900/90 backdrop-blur-xl border border-gold-400/30 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-bold text-sm">Posture Risk Score</span>
                      <span className={`text-2xl font-extrabold font-serif ${score > 70 ? "text-red-400" : score > 50 ? "text-amber-400" : "text-emerald-400"}`}>{score}%</span>
                    </div>
                    <div className="w-full h-2 bg-navy-700 rounded-full overflow-hidden mb-3">
                      <div className={`h-full rounded-full score-fill ${score > 70 ? "bg-gradient-to-r from-amber-500 to-red-500" : score > 50 ? "bg-gradient-to-r from-emerald-400 to-amber-400" : "bg-emerald-400"}`} style={{ width: `${score}%` }} />
                    </div>
                    <a href="#hero-form" className="block w-full py-2.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-bold text-xs rounded-xl text-center">
                      Book Detailed Assessment →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ─── Right: Analysis Panel ─── */}
          <div className="lg:col-span-7">
            {scanned ? (
              <div className="space-y-6 fade-in-up">
                {/* Score banner */}
                <div className="bg-gradient-to-r from-navy-800/80 to-navy-800/60 border border-navy-700/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative w-28 h-28 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(231,191,63,0.1)" strokeWidth="8" />
                      <circle cx="50" cy="50" r="42" fill="none" stroke="url(#scoreGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${score * 2.64} 264`} className="score-fill" />
                      <defs><linearGradient id="scoreGrad"><stop offset="0%" stopColor="#e7bf3f" /><stop offset="100%" stopColor="#ef4444" /></linearGradient></defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-extrabold text-white font-serif">{score}</span>
                      <span className="text-navy-400 text-[10px] font-bold uppercase tracking-wider">Risk</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-extrabold text-xl font-serif mb-1">Moderate-High Risk</h3>
                    <p className="text-navy-300/70 text-sm leading-relaxed">Your posture shows significant deviations in the thoracic and lumbar spine. We recommend an in-clinic assessment with advanced analysis.</p>
                  </div>
                </div>

                {/* Risk factors */}
                <div className="bg-navy-800/40 border border-navy-700/30 rounded-2xl p-6">
                  <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
                    <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Detailed Risk Breakdown
                  </h4>
                  <div className="space-y-3.5">
                    {riskFactors.map((r) => (
                      <div key={r.label}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-navy-200 text-xs font-semibold">{r.label}</span>
                          <span className={`text-xs font-extrabold ${r.severity === "high" ? "text-red-400" : r.severity === "moderate" ? "text-amber-400" : "text-emerald-400"}`}>{r.score}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-navy-700 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full score-fill ${r.severity === "high" ? "bg-red-500" : r.severity === "moderate" ? "bg-amber-400" : "bg-emerald-400"}`} style={{ width: `${r.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected joint detail */}
                {selectedJoint && (() => {
                  const j = getJoint(selectedJoint);
                  return (
                    <div className="bg-gold-400/10 border border-gold-400/25 rounded-2xl p-5 fade-in-up">
                      <h4 className="text-white font-bold text-sm mb-1">📍 {j.label}</h4>
                      <p className="text-navy-300 text-xs">Deviation: <strong className={j.status === "danger" ? "text-red-400" : j.status === "warn" ? "text-amber-400" : "text-emerald-400"}>{j.angle}</strong> from neutral</p>
                      <p className="text-navy-400 text-xs mt-2">Status: <span className={`font-bold uppercase ${j.status === "danger" ? "text-red-400" : j.status === "warn" ? "text-amber-400" : "text-emerald-400"}`}>{j.status === "danger" ? "Needs Attention" : j.status === "warn" ? "Monitor" : "Normal"}</span></p>
                    </div>
                  );
                })()}

                <a href="#hero-form" className="inline-flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl shadow-xl shadow-gold-500/20 pulse-gold">Book Full Posture Assessment — FREE <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg></a>
              </div>
            ) : (
              <div className="space-y-6">
                <h3 className="text-2xl font-extrabold font-serif text-white">How It Works</h3>
                {[
                  { step: "01", title: "Allow Camera Access", desc: "Enable camera permissions to let our system map your anatomical joints in real-time.", icon: "mobile" },
                  { step: "02", title: "AI Analysis", desc: "Computer vision maps your joint angles, spinal curvature, and weight distribution over your live video feed.", icon: "brain" },
                  { step: "03", title: "Risk Score", desc: "Get an instant Posture Risk Score with detailed breakdown by body region.", icon: "chart" },
                  { step: "04", title: "Corrective Plan", desc: "Receive a personalized corrective protocol designed by our clinical team.", icon: "pill" },
                ].map((s) => (
                  <div key={s.step} className="flex gap-4 items-start p-4 bg-navy-800/30 border border-navy-700/30 rounded-xl hover:bg-navy-800/50 hover:border-gold-400/20 transition-all">
                    <div className="w-12 h-12 bg-gold-400/10 border border-gold-400/20 rounded-xl flex items-center justify-center shrink-0">{stepIcons[s.icon]}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1"><span className="text-gold-400 text-[10px] font-extrabold tracking-widest">STEP {s.step}</span></div>
                      <h4 className="text-white font-bold text-sm">{s.title}</h4>
                      <p className="text-navy-400 text-xs leading-relaxed mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                ))}
                <button onClick={startCameraAndScan} className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm rounded-xl shadow-xl shadow-gold-500/20 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  Try AR Scan Demo Live
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}