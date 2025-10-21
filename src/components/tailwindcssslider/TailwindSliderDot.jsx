// SliderDots.jsx
import React from "react";

export default function SliderDots({ total, currentIndex, onSelect }) {
  return (
    <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i + 1)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            i + 1 === currentIndex
              ? "bg-yellow-400 scale-125"
              : "bg-gray-300 hover:bg-gray-400"
          }`}
        />
      ))}
    </div>
  );
}
