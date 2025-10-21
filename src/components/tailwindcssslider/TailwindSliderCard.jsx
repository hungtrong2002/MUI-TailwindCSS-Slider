// TailwindSliderCard.jsx
import React from "react";

export default function SliderCard({ img }) {
  if (!img) return null;
  const { src, alt, user, date, title, category } = img;

  return (
    <div className="relative flex-1 h-full overflow-hidden rounded-xl group cursor-pointer bg-gray-900">
      {/* Ảnh */}
      <img
        src={src}
        alt={alt || "Ảnh"}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover 
                   transition-transform duration-700 group-hover:scale-105 
                   opacity-0 animate-fadeIn"
      />

      {/* Lớp phủ */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

      {/* Overlay text */}
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white flex flex-col justify-end min-h-[150px]">
        {(date || user?.name) && (
          <p className="text-sm text-gray-300 mb-1 truncate h-[20px] leading-[20px]">
            {date && <span className="mr-1">{date}</span>}
            {user?.name && (
              <>
                by{" "}
                <span className="text-amber-400 font-medium">{user.name}</span>
              </>
            )}
          </p>
        )}

        {title && (
          <h3
            className="text-lg sm:text-xl font-bold leading-snug mb-1 line-clamp-2 min-h-[44px]"
            title={title}
          >
            {title}
          </h3>
        )}

        {category && category.trim() !== "" ? (
          <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold line-clamp-1 h-[18px]">
            {category}
          </p>
        ) : (
          <div className="h-[18px]" />
        )}
      </div>
    </div>
  );
}
