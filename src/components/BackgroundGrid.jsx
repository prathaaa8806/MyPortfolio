import React from 'react';

export default function BackgroundGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#F5F2ED] dark:bg-[#0B0B0E] transition-colors duration-300">
      {/* Dynamic Geometric Architectural Grid */}
      <div className="absolute inset-0 bg-pantone-grid opacity-85 dark:opacity-35" />

      {/* Ambient Radial Color Blurs */}
      <div className="absolute -top-[15%] left-1/4 w-[650px] h-[650px] bg-[#C92336]/[0.05] dark:bg-[#D72638]/[0.08] rounded-full blur-[140px] animate-pulse-slow" />
      <div className="absolute top-[30%] -right-[10%] w-[600px] h-[600px] bg-[#7E1C2A]/[0.05] dark:bg-[#8B1E2D]/[0.08] rounded-full blur-[150px] animate-float-slow" />
      <div className="absolute top-[60%] -left-[10%] w-[550px] h-[550px] bg-[#D8C7AD]/[0.08] dark:bg-[#E8DCC6]/[0.05] rounded-full blur-[140px] animate-pulse-slow" />
      <div className="absolute bottom-[2%] right-1/4 w-[700px] h-[700px] bg-[#C92336]/[0.04] dark:bg-[#D72638]/[0.06] rounded-full blur-[160px]" />
    </div>
  );
}
