"use client";

import { useEffect, useRef } from "react";
import DailyIframe from "@daily-co/daily-js";

interface VideoPlayerProps {
    roomUrl: string;
    onLeave: () => void;
}

export default function VideoPlayer({ roomUrl, onLeave }: VideoPlayerProps) {
    const videoContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!videoContainerRef.current) return;

        // Daily.co का फ्रेम बनाएँ
        const callFrame = DailyIframe.createFrame(videoContainerRef.current, {
            showLeaveButton: true,
            showFullscreenButton: true,
            iframeStyle: {
                width: "100%",
                height: "100%",
                border: "none",
                borderRadius: "16px",
                backgroundColor: "#0a192f", // आपका Navy Blue थीम
            },
        });

        // कॉल में जॉइन करें
        callFrame.join({ url: roomUrl });

        // जब यूज़र 'Leave' बटन दबाए, तो प्लेयर को हटा दें और वापस डैशबोर्ड दिखाएं
        callFrame.on("left-meeting", () => {
            callFrame.destroy();
            onLeave();
        });

        // क्लीनअप फंक्शन
        return () => {
            callFrame.destroy();
        };
    }, [roomUrl, onLeave]);

    return (
        <div className="fade-in flex flex-col space-y-4">
            <div className="flex justify-between items-center bg-navy-950 p-4 rounded-xl border border-navy-800 shadow-lg">
                <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <h3 className="text-white font-bold text-sm uppercase tracking-widest">Live Tele-Rehab Session</h3>
                </div>
                <button
                    onClick={onLeave}
                    className="px-4 py-2 bg-red-500/10 text-red-500 font-bold text-xs rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                >
                    End Session
                </button>
            </div>

            {/* 🔴 यहाँ वीडियो कॉल चलेगी 🔴 */}
            <div
                ref={videoContainerRef}
                className="w-full h-[600px] md:h-[700px] bg-navy-900 rounded-2xl shadow-2xl overflow-hidden border border-navy-800"
            />
        </div>
    );
}