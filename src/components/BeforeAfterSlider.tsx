"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  // Click on the container to jump to that position
  const handleContainerClick = (e: React.MouseEvent) => {
    if (isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      className={`relative w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden rounded-xl cursor-ew-resize select-none border border-accent/10 shadow-lg ${
        isDragging ? "active" : ""
      }`}
    >
      {/* Before Image (Background) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={beforeImage}
          alt="Before renovation"
          fill
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority
          className="object-cover"
        />
        <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-sm text-white text-xs uppercase tracking-widest font-medium rounded-sm">
          {beforeLabel}
        </div>
      </div>

      {/* After Image (Clipped Overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <div className="absolute inset-0 w-full h-full" style={{ width: containerRef.current?.getBoundingClientRect().width || "100%" }}>
          {/* Note: We force the image inside the clipped container to take the full width of the parent */}
          <div className="absolute inset-0 w-screen h-full max-w-[1200px] md:max-w-none" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
            <Image
              src={afterImage}
              alt="After renovation"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 px-3 py-1 bg-accent/90 backdrop-blur-sm text-white text-xs uppercase tracking-widest font-medium rounded-sm whitespace-nowrap z-10">
          {afterLabel}
        </div>
      </div>

      {/* Slider Line Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-accent/80 z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Drag handle button */}
        <div
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-accent text-white shadow-xl flex items-center justify-center cursor-grab active:cursor-grabbing border-2 border-white transition-transform z-30 ${
            isDragging ? "scale-110" : "hover:scale-105"
          }`}
          aria-label="Drag to compare before and after"
        >
          <ArrowLeftRight size={18} />
        </div>
      </div>
    </div>
  );
}
