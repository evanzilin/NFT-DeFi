import React, { useRef, useState } from "react";
import Star from "./star";

interface StarProgressBarProps {
  progress: number;
  setProgress: (progress: number) => void;
}

const StarProgressBar: React.FC<StarProgressBarProps> = ({
  progress,
  setProgress,
}) => {
  const barRef = useRef<HTMLDivElement | null>(null);
  const updateProgressFromPosition = (clientX: number) => {
    if (!barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    let newProgress = ((clientX - rect.left) / rect.width) * 100;
    newProgress = Math.max(0, Math.min(100, newProgress));
    setProgress(newProgress);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    updateProgressFromPosition(e.clientX);

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      updateProgressFromPosition(e.clientX);
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    updateProgressFromPosition(e.touches[0].clientX);

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      updateProgressFromPosition(e.touches[0].clientX);
    };

    const handleTouchEnd = () => {
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };

    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleTouchEnd);
  };

  return (
    <div className="relative w-full max-w-lg h-8 mt-10 mx-auto" ref={barRef}>
      <div className="absolute top-1/2 w-full h-1 bg-gray-500 rounded -translate-y-1/2 z-0 mx-4" />
      <div
        className="absolute top-1/2 h-1 bg-blue-500 rounded -translate-y-1/2 z-10 mx-4"
        style={{ width: `${progress}%` }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 cursor-pointer select-none touch-none"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        style={{
          left: `calc(${progress}% + 16px)`,
          touchAction: "none",
        }}
      >
        <Star className="w-8 h-8" />
      </div>
      <div className="absolute -top-9 left-1/2 -translate-x-1/2 text-[24px] text-[#FFD900] font-spline-sans-mono">
        {Math.round(progress) * 100}
      </div>
    </div>
  );
};

export default StarProgressBar;
