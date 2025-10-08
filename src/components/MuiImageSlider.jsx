import React, { useState, useEffect, useMemo, useRef } from "react";
import { Box, IconButton } from "@mui/material";
import { useSwipeable } from "react-swipeable";

export default function MuiImageSlider({ images = [], autoPlayDelay = 4000 }) {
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
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        mx: "auto",
        position: "relative",

        userSelect: "none",
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      {...handlers}
    >
      {/* -------- SLIDER AREA (ảnh) -------- */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          borderRadius: 4,
          height: { xs: 340, sm: 420, md: 480, lg: 520 },
        }}
      >
        {/* SLIDES */}
        <Box
          sx={{
            display: "flex",
            height: "100%",
            transition: isTransitioning ? "transform 0.7s ease-in-out" : "none",
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {extendedSlides.map((group, slideIndex) => (
            <Box
              key={slideIndex}
              sx={{
                flex: "0 0 100%",
                display: "flex",
                gap: 3.5,
                height: "100%",
              }}
            >
              {group.map((img, imgIndex) => (
                <Box
                  key={`${slideIndex}-${imgIndex}`}
                  sx={{
                    flex: 1,
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: 4,
                  }}
                >
                  <Box
                    component="img"
                    src={img.urls?.small || img.src}
                    alt={img.alt_description || img.alt || "Ảnh"}
                    loading="lazy"
                    sx={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  {img.user?.name && (
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 8,
                        left: 8,
                        right: 8,
                        bgcolor: "rgba(0,0,0,0.4)",
                        color: "white",
                        borderRadius: 1,
                        px: 1,
                        py: 0.5,
                        fontSize: 14,
                        textAlign: "left",
                      }}
                    >
                      {img.user.name}
                    </Box>
                  )}
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      {/* -------- DOT PAGINATION -------- */}
      <Box
        sx={{
          position: "absolute",
          bottom: -32,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 1,
        }}
      >
        {realSlides.map((_, i) => (
          <Box
            key={i}
            onClick={() => setIndex(i + 1)}
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              transition: "all 0.3s",
              bgcolor: i + 1 === index ? "#facc15" : "#d1d5db",
              transform: i + 1 === index ? "scale(1.25)" : "scale(1)",
              cursor: "pointer",
              "&:hover": { bgcolor: "#e5e7eb" },
            }}
          />
        ))}
      </Box>

      {/* -------- CONTROL BUTTONS (sát mép ngoài) -------- */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100vw", // toàn màn hình để nút ra ngoài
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <IconButton
          onClick={prevSlide}
          aria-label="Previous"
          sx={{
            pointerEvents: "auto",
            bgcolor: "#facc15", // vàng
            "&:hover": { bgcolor: "#fbbf24" },
            color: "black",
            fontWeight: "bold",
            p: { xs: 1, sm: 1.5, md: 2 },
            borderRadius: 1.5,
            boxShadow: 4,
            ml: { xs: 1, sm: 3 },
          }}
        >
          ❮
        </IconButton>

        <IconButton
          onClick={nextSlide}
          aria-label="Next"
          sx={{
            pointerEvents: "auto",
            bgcolor: "#facc15",
            "&:hover": { bgcolor: "#fbbf24" },
            color: "black",
            fontWeight: "bold",
            p: { xs: 1, sm: 1.5, md: 2 },
            borderRadius: 1.5,
            boxShadow: 4,
            mr: { xs: 1, sm: 3 },
          }}
        >
          ❯
        </IconButton>
      </Box>
    </Box>
  );
}
