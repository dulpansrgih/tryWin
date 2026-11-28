import React from "react";

export function IndonesiaFlag({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`rounded-xs overflow-hidden shadow-xs border border-slate-300/60 dark:border-slate-700/60 shrink-0 ${className}`}
      aria-label="Indonesia"
    >
      <rect width="24" height="8" fill="#e11d48" />
      <rect y="8" width="24" height="8" fill="#ffffff" />
    </svg>
  );
}

export function EnglishFlag({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`rounded-xs overflow-hidden shadow-xs border border-slate-300/60 dark:border-slate-700/60 shrink-0 ${className}`}
      aria-label="English (US/UK)"
    >
      <clipPath id="uk-clip">
        <rect width="24" height="16" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="24" height="16" fill="#1e3a8a" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#dc2626" strokeWidth="1.5" />
        <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="5" />
        <path d="M12 0 V16 M0 8 H24" stroke="#dc2626" strokeWidth="3" />
      </g>
    </svg>
  );
}
