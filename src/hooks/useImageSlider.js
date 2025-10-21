// src/hooks/useImageSlider.js
import { useState, useEffect, useMemo, useRef } from "react";
import { useSwipeable } from "react-swipeable";

export function useImageSlider(images = [], autoPlayDelay = 4000) {
  const [index, setIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [slidesPerView, setSlidesPerView] = useState(getSlidesPerView());
  const intervalRef = useRef(null);

  // ---------------- Responsive ----------------
  function getSlidesPerView() {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  useEffect(() => {
    const updateSlidesPerView = () => {
      const newSpv = getSlidesPerView();
      setSlidesPerView((prevSpv) => {
        if (prevSpv !== newSpv) {
          setIndex(1);
        }
        return newSpv;
      });
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  // ---------------- Group slides ----------------
  const totalSlides = Math.ceil(images.length / slidesPerView);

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

  // ---------- Return ----------
  return {
    index,
    setIndex,
    isPaused,
    setIsPaused,
    isTransitioning,
    realSlides,
    extendedSlides,
    nextSlide,
    prevSlide,
    handlers,
  };
}
