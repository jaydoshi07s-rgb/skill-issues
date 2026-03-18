'use client';

import React from 'react';

/* ------------------------------------------------------------------ */
/*  12 unique SVG avatar components                                   */
/*  Colors: ONLY #34D399 (mint), #FFFFFF (white), #000000 (black)     */
/* ------------------------------------------------------------------ */

function Avatar1() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="47" stroke="#34D399" strokeWidth="3" fill="none" />
      <rect x="25" y="18" width="50" height="16" rx="8" fill="#000000" />
      <circle cx="38" cy="46" r="3" fill="#000000" />
      <circle cx="62" cy="46" r="3" fill="#000000" />
      <path d="M42 56 Q50 62 58 56" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="38" cy="44" r="8" stroke="#34D399" strokeWidth="2.5" fill="none" />
      <circle cx="62" cy="44" r="8" stroke="#34D399" strokeWidth="2.5" fill="none" />
      <line x1="46" y1="44" x2="54" y2="44" stroke="#34D399" strokeWidth="2" />
    </svg>
  );
}

function Avatar2() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#34D399" />
      <path d="M20 35 Q25 10 50 15 Q75 10 80 35" fill="#000000" />
      <path d="M75 20 Q82 25 78 35" fill="#000000" />
      <circle cx="38" cy="45" r="4" fill="#FFFFFF" />
      <circle cx="62" cy="45" r="4" fill="#FFFFFF" />
      <circle cx="39" cy="45" r="2" fill="#000000" />
      <circle cx="63" cy="45" r="2" fill="#000000" />
      <path d="M42 58 Q50 64 58 58" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Avatar3() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#000000" />
      <circle cx="50" cy="52" r="28" fill="#FFFFFF" />
      <path d="M22 38 Q28 12 50 18 Q72 12 78 38" fill="#34D399" />
      <path d="M30 30 L28 20" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <path d="M42 26 L40 16" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 26 L60 16" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <path d="M70 30 L72 20" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="48" r="3" fill="#000000" />
      <circle cx="60" cy="48" r="3" fill="#000000" />
      <path d="M44 60 Q50 66 56 60" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M22 42 Q22 30 28 38" stroke="#34D399" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="19" y="38" width="10" height="14" rx="5" fill="#34D399" />
      <path d="M78 42 Q78 30 72 38" stroke="#34D399" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="71" y="38" width="10" height="14" rx="5" fill="#34D399" />
    </svg>
  );
}

function Avatar4() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#FFFFFF" />
      <path d="M20 45 Q22 15 50 20 Q78 15 80 45 L80 55 Q75 50 70 55 L65 45 Q60 20 50 25 Q40 20 35 45 L30 55 Q25 50 20 55 Z" fill="#34D399" />
      <ellipse cx="50" cy="18" rx="18" ry="12" fill="#34D399" />
      <circle cx="50" cy="12" r="3" fill="#000000" />
      <circle cx="40" cy="48" r="3" fill="#000000" />
      <circle cx="60" cy="48" r="3" fill="#000000" />
      <path d="M44 60 Q50 64 56 60" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Avatar5() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#34D399" />
      <circle cx="50" cy="52" r="28" fill="#FFFFFF" />
      <path d="M25 40 Q30 18 50 22 Q70 18 75 40" fill="#000000" />
      <circle cx="35" cy="35" r="5" fill="#000000" />
      <circle cx="65" cy="35" r="5" fill="#000000" />
      <circle cx="50" cy="28" r="4" fill="#000000" />
      <circle cx="40" cy="50" r="2.5" fill="#000000" />
      <circle cx="60" cy="50" r="2.5" fill="#000000" />
      <rect x="36" y="28" width="5" height="2" rx="1" fill="#000000" />
      <rect x="59" y="28" width="5" height="2" rx="1" fill="#000000" />
      <path d="M40 62 Q50 70 60 62" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="42" y="62" width="16" height="5" rx="2.5" fill="#FFFFFF" />
    </svg>
  );
}

function Avatar6() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#000000" />
      <circle cx="50" cy="52" r="28" fill="#34D399" />
      <rect x="26" y="22" width="48" height="18" rx="2" fill="#000000" />
      <circle cx="40" cy="48" r="3" fill="#000000" />
      <circle cx="60" cy="48" r="3" fill="#000000" />
      <rect x="32" y="42" width="16" height="10" rx="3" fill="#FFFFFF" />
      <rect x="52" y="42" width="16" height="10" rx="3" fill="#FFFFFF" />
      <circle cx="40" cy="47" r="2.5" fill="#000000" />
      <circle cx="60" cy="47" r="2.5" fill="#000000" />
      <path d="M45 62 L55 62" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Avatar7() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#FFFFFF" />
      <circle cx="50" cy="54" r="26" fill="#000000" />
      <ellipse cx="50" cy="28" rx="26" ry="22" fill="#34D399" />
      <circle cx="40" cy="50" r="4" fill="#FFFFFF" />
      <circle cx="60" cy="50" r="4" fill="#FFFFFF" />
      <circle cx="41" cy="50" r="2" fill="#34D399" />
      <circle cx="61" cy="50" r="2" fill="#34D399" />
      <path d="M42 64 Q50 70 58 64" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Avatar8() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#34D399" />
      <circle cx="50" cy="52" r="28" fill="#FFFFFF" />
      <path d="M28 40 Q30 22 50 26 L52 26 L52 40 L28 40 Z" fill="#000000" />
      <circle cx="40" cy="50" r="2.5" fill="#000000" />
      <circle cx="60" cy="50" r="2.5" fill="#000000" />
      <path d="M45 60 Q50 64 55 60" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M22 44 Q22 32 30 40" stroke="#34D399" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="18" y="40" width="12" height="16" rx="6" fill="#34D399" />
      <path d="M78 44 Q78 32 70 40" stroke="#34D399" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="70" y="40" width="12" height="16" rx="6" fill="#34D399" />
    </svg>
  );
}

function Avatar9() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#000000" />
      <circle cx="50" cy="52" r="28" stroke="#FFFFFF" strokeWidth="2" fill="none" />
      <path d="M25 40 Q30 15 50 20 Q70 15 75 40" fill="#34D399" />
      <path d="M36 50 Q40 46 44 50" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M56 50 Q60 46 64 50" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M44 60 Q50 65 56 60" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M20 20 L22 26 L18 26 Z" fill="#34D399" />
      <path d="M78 18 L80 24 L76 24 Z" fill="#34D399" />
      <circle cx="30" cy="14" r="2" fill="#34D399" />
      <circle cx="72" cy="12" r="1.5" fill="#34D399" />
      <path d="M82 30 L84 36 L80 36 Z" fill="#34D399" />
    </svg>
  );
}

function Avatar10() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#34D399" />
      <circle cx="50" cy="52" r="28" fill="#34D399" />
      <rect x="30" y="38" width="16" height="5" rx="2" fill="#000000" />
      <rect x="54" y="38" width="16" height="5" rx="2" fill="#000000" />
      <circle cx="40" cy="48" r="4" fill="#FFFFFF" />
      <circle cx="60" cy="48" r="4" fill="#FFFFFF" />
      <circle cx="40" cy="48" r="2" fill="#000000" />
      <circle cx="60" cy="48" r="2" fill="#000000" />
      <path d="M44 60 Q50 66 56 60" stroke="#000000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M50 22 Q68 18 72 30 L72 20 Q68 10 50 14 Z" fill="#000000" />
      <path d="M72 30 L76 36 Q78 26 72 20 Z" fill="#000000" />
    </svg>
  );
}

function Avatar11() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#FFFFFF" />
      <rect x="30" y="18" width="40" height="20" rx="6" fill="#000000" />
      <circle cx="40" cy="48" r="2.5" fill="#000000" />
      <circle cx="60" cy="48" r="2.5" fill="#000000" />
      <path d="M46 58 L54 58" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 72 Q32 64 50 66 Q68 64 70 72 L70 80 L30 80 Z" fill="#34D399" />
      <rect x="44" y="66" width="12" height="4" rx="2" fill="#34D399" />
    </svg>
  );
}

function Avatar12() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#000000" />
      <circle cx="50" cy="50" r="30" stroke="#34D399" strokeWidth="2" fill="none" />
      <circle cx="40" cy="45" r="3" fill="#FFFFFF" />
      <circle cx="60" cy="45" r="3" fill="#FFFFFF" />
      <path d="M40 60 Q50 68 60 60" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export const AVATARS = [
  { id: '1', name: 'Scholar', component: Avatar1 },
  { id: '2', name: 'Creator', component: Avatar2 },
  { id: '3', name: 'Developer', component: Avatar3 },
  { id: '4', name: 'Artist', component: Avatar4 },
  { id: '5', name: 'Explorer', component: Avatar5 },
  { id: '6', name: 'Focused', component: Avatar6 },
  { id: '7', name: 'Chill', component: Avatar7 },
  { id: '8', name: 'Techie', component: Avatar8 },
  { id: '9', name: 'Dreamer', component: Avatar9 },
  { id: '10', name: 'Bold', component: Avatar10 },
  { id: '11', name: 'Classic', component: Avatar11 },
  { id: '12', name: 'Minimal', component: Avatar12 },
];

export default function AvatarDisplay({
  avatarId,
  size = 40,
}: {
  avatarId: string | null;
  size?: number;
}) {
  const avatar = AVATARS.find((a) => a.id === avatarId);

  if (!avatar) {
    return (
      <div
        style={{ width: size, height: size }}
        className="rounded-full bg-[#171717] flex items-center justify-center text-text-muted font-bold"
      >
        <span style={{ fontSize: size * 0.35 }}>?</span>
      </div>
    );
  }

  const Component = avatar.component;
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full overflow-hidden"
    >
      <Component />
    </div>
  );
}
