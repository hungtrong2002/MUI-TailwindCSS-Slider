import React, { useState, useEffect, useMemo, useRef } from "react";
import { useSwipeable } from "react-swipeable";

export default function TailwindImageSlider({
  images = [],
  autoPlayDelay = 4000,
}) {
  const [index, setIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [slidesPerView, setSlidesPerView] = useState(getSlidesPerView());
  const intervalRef = useRef(null);

  // ---------------- Responsive ----------------
  function getSlidesPerView() {
    if (typeof window === "undefined") return 1;
    return window.innerWidth < 768 ? 1 : 3;
  }

  useEffect(() => {
    const handleResize = () => {
      clearTimeout(window.__resizeTimer);
      window.__resizeTimer = setTimeout(() => {
        const spv = getSlidesPerView();
        setSlidesPerView(spv);
        setIndex(1);
      }, 150);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images]);

  const totalSlides = Math.ceil(images.length / slidesPerView);

  // ---------------- Group slides ----------------
  const realSlides = useMemo(() => {
    const result = [];
    for (let i = 0; i < totalSlides; i++) {
      const start = i * slidesPerView;
      result.push(images.slice(start, start + slidesPerView));
    }
    return result;
  }, [images, totalSlides, slidesPerView]);

  const extendedSlides = useMemo(() => {
    if (realSlides.length <= 1) return realSlides;
    return [realSlides[realSlides.length - 1], ...realSlides, realSlides[0]];
  }, [realSlides]);

  // ---------------- Controls ----------------
  const nextSlide = () => setIndex((prev) => prev + 1);
  const prevSlide = () => setIndex((prev) => prev - 1);

  const handlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    trackMouse: true,
  });

  // ---------------- Auto play ----------------
  useEffect(() => {
    if (isPaused || extendedSlides.length <= 1) return;
    intervalRef.current = setInterval(nextSlide, autoPlayDelay);
    return () => clearInterval(intervalRef.current);
  }, [isPaused, autoPlayDelay, extendedSlides.length, slidesPerView]);

  // ---------------- Infinite loop ----------------
  useEffect(() => {
    if (!isTransitioning) return;

    if (index === extendedSlides.length - 1) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(1);
      }, 700);
    } else if (index === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(extendedSlides.length - 2);
      }, 700);
    }
  }, [index, extendedSlides.length]);

  useEffect(() => {
    if (!isTransitioning) {
      const id = setTimeout(() => setIsTransitioning(true), 50);
      return () => clearTimeout(id);
    }
  }, [isTransitioning]);

  if (!images?.length) return null;

  // ---------------- Render ----------------
  return (
    <div
      {...handlers}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full max-w-[1280px] mx-auto select-none"
    >
      {/* -------- SLIDER AREA (ảnh) -------- */}
      <div className="relative overflow-hidden w-full rounded-2xl h-[340px] sm:h-[420px] md:h-[480px] lg:h-[520px]">
        {/* SLIDES */}
        <div
          className="flex h-full"
          style={{
            transition: isTransitioning ? "transform 0.7s ease-in-out" : "none",
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {extendedSlides.map((group, slideIndex) => (
            <div
              key={slideIndex}
              className="flex flex-shrink-0 w-full gap-7  h-full"
            >
              {group.map((img, imgIndex) => (
                <div
                  key={`${slideIndex}-${imgIndex}`}
                  className="flex-1 relative overflow-hidden rounded-xl"
                >
                  <img
                    src={img.urls?.small || img.src}
                    alt={img.alt_description || img.alt || "Ảnh"}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {img.user?.name && (
                    <div className="absolute bottom-2 left-2 right-2 bg-black/40 text-white text-sm rounded px-1 py-0.5 text-left">
                      {img.user.name}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* -------- DOT PAGINATION -------- */}
      <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-2">
        {realSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i + 1)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i + 1 === index
                ? "bg-yellow-400 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* -------- CONTROL BUTTONS (sát mép ngoài) -------- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-full flex justify-between items-center pointer-events-none">
        <button
          onClick={prevSlide}
          aria-label="Previous"
          className="pointer-events-auto bg-yellow-400 hover:bg-yellow-500 text-black font-bold p-2 sm:p-3 md:p-4 rounded-xl shadow-lg ml-2 sm:ml-4 transition"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next"
          className="pointer-events-auto bg-yellow-400 hover:bg-yellow-500 text-black font-bold p-2 sm:p-3 md:p-4 rounded-xl shadow-lg mr-2 sm:mr-4 transition"
        >
          ❯
        </button>
      </div>
    </div>
  );
}
