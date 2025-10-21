import React from "react";
import { Box } from "@mui/material";
import MuiSliderCard from "./MuiSliderCard";
import MuiSliderDots from "./MuiSliderDots";
import MuiSliderControlButtons from "./MuiSliderControlButtons";
import { useImageSlider } from "../../hooks/useImageSlider";

export default function MuiImageSlider({ images = [], autoPlayDelay = 4000 }) {
  const {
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
  } = useImageSlider(images, autoPlayDelay);

  if (!images?.length) return null;

  return (
    <Box
      {...handlers}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      sx={{
        width: "100%",
        maxWidth: "1280px",
        mx: "auto",
        mt: "3rem",
        mb: "3rem",
        px: { xs: "0.75rem", sm: "1rem", md: "1.5rem" },
        position: "relative",
        userSelect: "none",
      }}
    >
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          borderRadius: "1rem",
          // 🔹 Đồng bộ chiều cao Tailwind
          height: {
            xs: 400, // h-[400px]
            sm: 460, // sm:h-[460px]
            md: 520, // md:h-[520px]
            lg: 560, // lg:h-[560px]
          },
          backgroundColor: "transparent",
        }}
      >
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
                flexShrink: 0,
                width: "100%",
                height: "100%",
                gap: { xs: "12px", sm: "20px", md: "28px" },
                px: { xs: "0.75rem", sm: "1rem", md: "1.5rem" },
                boxSizing: "border-box",
              }}
            >
              {group.map((img, imgIndex) => (
                <MuiSliderCard key={`${slideIndex}-${imgIndex}`} img={img} />
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      <MuiSliderDots
        total={realSlides.length}
        currentIndex={index}
        onSelect={setIndex}
      />
      <MuiSliderControlButtons onPrev={prevSlide} onNext={nextSlide} />
    </Box>
  );
}
