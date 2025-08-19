import React from "react";

type LoadingStateProps = {
  size?: number; // size in px (default 64)
  text?: string; // loading message
};

const LoadingState: React.FC<LoadingStateProps> = ({ size = 64, text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-500">
      <svg
        className="animate-spin mb-4"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M4 4v5h.582m15.838 0H20v5h-.582M4 14v5h.582M19.418 14H20v5h-.582"
        />
      </svg>
      <p className="text-lg font-semibold">{text}</p>
    </div>
  );
};

export default LoadingState;
