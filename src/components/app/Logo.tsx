// src/components/AIFormMascot.tsx
import type { SVGProps } from "react";

interface AIFormMascotProps extends SVGProps<SVGSVGElement> {
  isThinking?: boolean;
}

export function AIFormMascot({ isThinking = false, ...props }: AIFormMascotProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mascotBody" x1="20" y1="24" x2="100" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="screenGlow" x1="32" y1="42" x2="88" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
      </defs>


      <path d="M60 10L62.5 17.5L70 20L62.5 22.5L60 30L57.5 22.5L50 20L57.5 17.5L60 10Z" fill="#A78BFA" />
      <rect x="58.5" y="27" width="3" height="9" rx="1.5" fill="#6366F1" />


      <rect x="12" y="53" width="9" height="22" rx="4.5" fill="#4F46E5" />
      <rect x="99" y="53" width="9" height="22" rx="4.5" fill="#4F46E5" />


      <rect x="18" y="33" width="84" height="68" rx="22" fill="url(#mascotBody)" />


      <rect x="28" y="43" width="64" height="48" rx="14" fill="url(#screenGlow)" />


      <rect x="39" y="54" width="12" height="13" rx="6" fill="#38BDF8" />
      <circle cx="42.5" cy="57.5" r="2.2" fill="white" />

      <rect x="69" y="54" width="12" height="13" rx="6" fill="#38BDF8" />
      <circle cx="72.5" cy="57.5" r="2.2" fill="white" />


      <path d="M50 74C53 78.5 67 78.5 70 74" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}