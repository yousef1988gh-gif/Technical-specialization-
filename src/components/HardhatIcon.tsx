import React from "react";

interface HardhatIconProps {
  className?: string;
}

export const HardhatIcon: React.FC<HardhatIconProps> = ({ className = "w-6 h-6" }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Helmet Dome */}
      <path
        d="M3 14C3 9.02944 7.02944 5 12 5C16.9706 5 21 9.02944 21 14H3Z"
        fill="currentColor"
      />
      {/* Front / Bottom Rim */}
      <path
        d="M2 14.5C2 13.6716 2.67157 13 3.5 13H20.5C21.3284 13 22 13.6716 22 14.5C22 15.3284 21.3284 16 20.5 16H3.5C2.67157 16 2 15.3284 2 14.5Z"
        fill="currentColor"
      />
      {/* Center Ridge / Crest */}
      <rect
        x="10.5"
        y="4"
        width="3"
        height="8"
        rx="1.5"
        fill="#0f172a"
        opacity="0.3"
      />
      {/* Subtle Side Vent Lines */}
      <path
        d="M7 10C7.5 8 9 7 9 7"
        stroke="#0f172a"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M17 10C16.5 8 15 7 15 7"
        stroke="#0f172a"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
};
