import React, { useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";

export default function TailwindImageSlider({ images }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Responsive slides per view
  const slidesPerView = window.innerWidth < 768 ? 1 : 3; // <768px: 1 ảnh, >=768px: 3 ảnh
  const totalSlides = Math.ceil(images.length / slidesPerView);

  const nextSlide = () => setIndex((prev) => (prev + 1) % totalSlides);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + totalSlides) % totalSlides);

  const handlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    trackMouse: true,
  });

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [index, isPaused]);

  if (!images || images.length === 0) return null;

  return (
    <div
      {...handlers}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full max-w-7xl mx-auto px-4 md:px-8"
    >
      <div className="relative w-full h-[350px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-2xl shadow-lg">
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {Array.from({ length: totalSlides }).map((_, slideIndex) => (
            <div
              key={slideIndex}
              className="flex w-full flex-shrink-0 gap-4 px-1"
            >
              {images
                .slice(
                  slideIndex * slidesPerView,
                  slideIndex * slidesPerView + slidesPerView
                )
                .map((img) => (
                  <div
                    key={img.id}
                    className={`w-full md:w-1/3 h-full relative`}
                  >
                    <img
                      src={img.urls.small}
                      alt={img.alt_description || img.user.name}
                      className="w-full h-full object-cover rounded-lg"
                      loading="lazy"
                    />
                    <div className="absolute bottom-2 left-2 right-2 bg-black/40 text-white text-sm p-1 rounded">
                      {img.user.name}
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute top-1/2 left-[-20px] md:left-4 -translate-y-1/2 bg-white/70 hover:bg-white p-3 md:p-4 rounded-full shadow transition z-10"
        >
          ◀
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute top-1/2 right-[-20px] md:right-4 -translate-y-1/2 bg-white/70 hover:bg-white p-3 md:p-4 rounded-full shadow transition z-10"
        >
          ▶
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 w-full flex justify-center gap-2 z-10">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <span
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 md:w-4 md:h-4 rounded-full cursor-pointer transition-colors ${
                i === index ? "bg-blue-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
