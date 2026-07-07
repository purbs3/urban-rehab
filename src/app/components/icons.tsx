// ═══════════════════════════════════════════════════════════════
// Urban Rehab — Premium SVG Icon Library
// Brand: stroke-width 1.5-2, Matte Gold (#c9a227) + Navy (#0a1128)
// ═══════════════════════════════════════════════════════════════

import { type SVGProps } from "react";
type P = SVGProps<SVGSVGElement> & { size?: number };
function d(p: P, size = 20) {
  const { size: _s, strokeWidth: sw, className: cn, ...rest } = p;
  return { width: _s ?? size, height: _s ?? size, viewBox: "0 0 24 24" as const, fill: "none" as const, stroke: "currentColor", strokeWidth: sw ?? 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: cn ?? "", ...rest };
}

// ─── General ──────────────────────────────────────────────
export const IconSparkle = (p: P) => <svg {...d(p)}><path d="M12 3v1m0 16v1m-8-9H3m18 0h-1m-2.636-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>;
export const IconStar = (p: P) => <svg {...d(p)}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" /></svg>;
export const IconTarget = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;

// ─── Navigation / Service Modes ───────────────────────────
export const IconHome = (p: P) => <svg {...d(p)}><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" /></svg>;
export const IconClinic = (p: P) => <svg {...d(p)}><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3" /><path d="M9 7h1m5 0h1M9 11h1m5 0h1M9 15h1m5 0h1" /><path d="M12 3v4M10 5h4" /></svg>;
export const IconVideo = (p: P) => <svg {...d(p)}><path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>;
export const IconLaptop = (p: P) => <svg {...d(p)}><path d="M4 16V6a2 2 0 012-2h12a2 2 0 012 2v10" /><path d="M2 18h20" /><path d="M9 22h6" /></svg>;

// ─── AI / Tech ────────────────────────────────────────────
export const IconBrain = (p: P) => <svg {...d(p)}><path d="M12 2a5 5 0 00-4.9 4.02A4 4 0 004 10a4 4 0 00.67 2.22A3.5 3.5 0 004 15a3.5 3.5 0 002.67 3.39A4 4 0 0010 22h4a4 4 0 003.33-3.61A3.5 3.5 0 0020 15a3.5 3.5 0 00-.67-2.78A4 4 0 0020 10a4 4 0 00-3.1-3.98A5 5 0 0012 2z" /><path d="M12 2v20" /><path d="M8 6c2 1 4 1 4 4" /><path d="M16 6c-2 1-4 1-4 4" /><path d="M8 18c2-1 4-1 4-4" /><path d="M16 18c-2-1-4-1-4-4" /></svg>;
export const IconLightning = (p: P) => <svg {...d(p)}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>;
export const IconLock = (p: P) => <svg {...d(p)}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>;
export const IconShield = (p: P) => <svg {...d(p)}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
export const IconShieldCheck = (p: P) => <svg {...d(p)}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>;

// ─── Search / Alert ───────────────────────────────────────
export const IconSearch = (p: P) => <svg {...d(p)}><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>;
export const IconAlertCircle = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="10" /><path d="M12 8v4m0 4h.01" /></svg>;

// ─── Body / Medical ───────────────────────────────────────
export const IconHeadProfile = (p: P) => <svg {...d(p)}><path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17a2 2 0 002 2h4a2 2 0 002-2v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z" /><path d="M9 21h6" /></svg>;
export const IconShoulder = (p: P) => <svg {...d(p)}><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" /><path d="M4 21c0-4.418 3.582-8 8-8s8 3.582 8 8" /><path d="M3 13l4 1m14-1l-4 1" /></svg>;
export const IconSpine = (p: P) => <svg {...d(p)}><path d="M12 2v20" /><path d="M8 4h8M9 8h6M8 12h8M9 16h6M10 20h4" /></svg>;
export const IconHand = (p: P) => <svg {...d(p)}><path d="M18 11V6a2 2 0 10-4 0v1" /><path d="M14 10V4a2 2 0 10-4 0v6" /><path d="M10 10V5a2 2 0 10-4 0v9a8 8 0 0016 0v-3a2 2 0 10-4 0v2" /></svg>;
export const IconLumbar = (p: P) => <svg {...d(p)}><path d="M12 2v4m0 4v4m0 4v4" /><ellipse cx="12" cy="8" rx="5" ry="2" /><ellipse cx="12" cy="16" rx="5" ry="2" /><path d="M7 8v8m10-8v8" /></svg>;
export const IconPelvis = (p: P) => <svg {...d(p)}><path d="M4 10c0-2 2-4 4-5h8c2 1 4 3 4 5" /><path d="M4 10c0 4 3 7 5 9l3-3 3 3c2-2 5-5 5-9" /><circle cx="12" cy="7" r="2" /></svg>;
export const IconKnee = (p: P) => <svg {...d(p)}><path d="M12 2v6" /><circle cx="12" cy="11" r="3" /><path d="M12 14v8" /><path d="M8 11h8" /><path d="M9 6c1.5 1 4.5 1 6 0" /><path d="M9 16c1.5-1 4.5-1 6 0" /></svg>;
export const IconFoot = (p: P) => <svg {...d(p)}><path d="M4 18c0-2 1-4 3-5l2-1c1-.5 2-2 2-3V4" /><path d="M11 4c0 3 1 5 3 6l4 2c2 1 3 3 3 5v1H4v-1" /><path d="M4 20h17" /></svg>;

// ─── E-Commerce / Fitness ─────────────────────────────────
export const IconDumbbell = (p: P) => <svg {...d(p)}><path d="M6.5 6.5h11M7 4v5m10-5v5M4 7h3m10 0h3" /><path d="M6.5 17.5h11M7 15v5m10-5v5M4 17h3m10 0h3" /><path d="M12 11v2" /></svg>;
export const IconApple = (p: P) => <svg {...d(p)}><path d="M12 3c-1.5 0-3 .5-4 2-2 3-2 6 0 9s3 6 4 8c1-2 2-5 4-8s2-6 0-9c-1-1.5-2.5-2-4-2z" /><path d="M12 3c0-1 1-2 2-2" /></svg>;
export const IconPill = (p: P) => <svg {...d(p)}><path d="M10.5 1.5l-8 8a4.24 4.24 0 006 6l8-8a4.24 4.24 0 00-6-6z" /><path d="M6.5 9.5l5-5" /></svg>;
export const IconClipboard = (p: P) => <svg {...d(p)}><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="1" /><path d="M9 14l2 2 4-4" /></svg>;
export const IconCart = (p: P) => <svg {...d(p)}><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" /></svg>;

// ─── People / Community ───────────────────────────────────
export const IconUser = (p: P) => <svg {...d(p)}><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
export const IconUsers = (p: P) => <svg {...d(p)}><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
export const IconElder = (p: P) => <svg {...d(p)}><circle cx="12" cy="5" r="3" /><path d="M12 8v4" /><path d="M8 22l2-10h4l2 10" /><path d="M6 14h12" /><path d="M10 22h4" /></svg>;
export const IconFamily = (p: P) => <svg {...d(p)}><circle cx="8" cy="6" r="2.5" /><circle cx="16" cy="6" r="2.5" /><path d="M3 20c0-3.5 2.5-6 5-6s5 2.5 5 6" /><path d="M11 20c0-3.5 2.5-6 5-6s5 2.5 5 6" /><circle cx="12" cy="13" r="2" /></svg>;

// ─── Sports / Motion ──────────────────────────────────────
export const IconSoccer = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="10" /><path d="M12 2l2.5 6.5L21 12l-6.5 2.5L12 22l-2.5-7.5L3 12l6.5-2.5L12 2z" /></svg>;
export const IconHeart = (p: P) => <svg {...d(p)}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>;
export const IconGrad = (p: P) => <svg {...d(p)}><path d="M12 3L1 9l11 6 9-4.91V17" /><path d="M5 13.18v4L12 21l7-3.82v-4" /></svg>;

// ─── B2B / Business ───────────────────────────────────────
export const IconBuilding = (p: P) => <svg {...d(p)}><path d="M3 21h18" /><path d="M5 21V7l8-4v18" /><path d="M19 21V11l-6-4" /><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" /></svg>;
export const IconGym = (p: P) => <svg {...d(p)}><path d="M6 5v14M18 5v14M2 8h4m12 0h4M2 16h4m12 0h4M6 8h12v8H6z" /></svg>;
export const IconStadium = (p: P) => <svg {...d(p)}><path d="M2 12c0-4 4.5-7 10-7s10 3 10 7" /><path d="M2 12c0 4 4.5 7 10 7s10-3 10-7" /><path d="M2 12h20" /><path d="M12 5v14" /></svg>;

// ─── Status / Metrics ─────────────────────────────────────
export const IconFlame = (p: P) => <svg {...d(p)}><path d="M12 22c-4.97 0-7-3.58-7-7a8.15 8.15 0 014-7c0 2 1 3 2.5 4.5C13 14 14 13 14 11c1.5 1.5 3.5 4 3.5 7 0 3-2.03 4-5.5 4z" /><path d="M10 17c0 1.1.9 2 2 2s2-.9 2-2c0-2-2-3-2-3s-2 1-2 3z" /></svg>;
export const IconTrophy = (p: P) => <svg {...d(p)}><path d="M6 9H4a2 2 0 01-2-2V5h4" /><path d="M18 9h2a2 2 0 002-2V5h-4" /><path d="M4 5h16v4a6 6 0 01-6 6h-4a6 6 0 01-6-6V5z" /><path d="M12 15v3" /><path d="M8 21h8" /><path d="M8 18h8" /></svg>;
export const IconMedal = (p: P) => <svg {...d(p)}><circle cx="12" cy="8" r="6" /><path d="M12 14v8" /><path d="M9 18l3-2 3 2" /><path d="M10 6l1 2h2l1-2" /></svg>;
export const IconTrendDown = (p: P) => <svg {...d(p)}><path d="M22 17l-5-5-4 4-6-6-4 4" /><path d="M17 17h5v-5" /></svg>;
export const IconSmile = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9h.01M15 9h.01" /></svg>;
export const IconCalendar = (p: P) => <svg {...d(p)}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
export const IconClock = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
export const IconPhone = (p: P) => <svg {...d(p)}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg>;
export const IconMobile = (p: P) => <svg {...d(p)}><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></svg>;
export const IconChat = (p: P) => <svg {...d(p)}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>;
export const IconCreditCard = (p: P) => <svg {...d(p)}><rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" /></svg>;
export const IconCheckCircle = (p: P) => <svg {...d(p)}><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>;
export const IconAlarm = (p: P) => <svg {...d(p)}><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2" /><path d="M5 3L2 6m20-3l-3 3" /></svg>;
export const IconChart = (p: P) => <svg {...d(p)}><path d="M18 20V10M12 20V4M6 20v-6" /></svg>;
export const IconStethoscope = (p: P) => <svg {...d(p)}><path d="M4 12a4 4 0 014-4h0a4 4 0 014 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2v-1z" /><path d="M8 8V6a4 4 0 018 0v6a4 4 0 004-4" /><circle cx="20" cy="8" r="1" /></svg>;
export const IconNoSpam = (p: P) => <svg {...d(p)}><path d="M18.364 5.636a9 9 0 11-12.728 0 9 9 0 0112.728 0z" /><path d="M5.636 18.364L18.364 5.636" /></svg>;
export const IconInstant = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l3 3" /></svg>;
export const IconYoga = (p: P) => <svg {...d(p)}><circle cx="12" cy="4" r="2" /><path d="M12 6v5" /><path d="M5 22l4-7h6l4 7" /><path d="M4 13l8 2 8-2" /></svg>;
export const IconBook = (p: P) => <svg {...d(p)}><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;

// ─── Gamification / Badges ────────────────────────────────
export const IconCrown = (p: P) => <svg {...d(p)}><path d="M2 20h20M4 17l2-11 4 4 2-8 2 8 4-4 2 11H4z" /></svg>;
export const IconBicep = (p: P) => <svg {...d(p)}><path d="M7 11c0-2 1-3 2.5-3S12 10 12 12v4c0 2.5-1.5 4-4 4H6" /><path d="M7 11V6a3 3 0 016 0v1" /><path d="M13 7c1 0 3 .5 3 3v2c0 2-1 4-4 5" /><path d="M17 10c1 0 2 .5 2 2v1c0 1.5-1 2.5-2 3" /></svg>;
export const IconGamepad = (p: P) => <svg {...d(p)}><rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4m-2-2v4" /><circle cx="16" cy="10" r="1" /><circle cx="18" cy="12" r="1" /></svg>;
export const IconCoin = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v10" /><path d="M9 9.5c0-1 1.5-1.5 3-1.5s3 .5 3 1.5-1.5 1.5-3 2-3 .5-3 1.5 1.5 1.5 3 1.5 3-.5 3-1.5" /></svg>;
export const IconVip = (p: P) => <svg {...d(p)}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" /><circle cx="12" cy="12" r="3" /></svg>;
export const IconWallet = (p: P) => <svg {...d(p)}><rect x="2" y="6" width="20" height="14" rx="2" /><path d="M2 10h20" /><path d="M16 14h2" /></svg>;

// ─── Additional medical / dashboard ───────────────────────
export const IconBicepAlt = (p: P) => <svg {...d(p)}><path d="M5 18a7 7 0 0112-5c1.5 1.5 2 4 2 5" /><path d="M9 11V7a4 4 0 018 0" /><path d="M12 3v2" /></svg>;
export const IconPulse = (p: P) => <svg {...d(p)}><path d="M3 12h4l3-9 4 18 3-9h4" /></svg>;
export const IconMoodHappy = (p: P) => <svg {...d(p)}><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>;
export const IconActivity = (p: P) => <svg {...d(p)}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>;
