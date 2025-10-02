import React, { useState, useEffect } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { useSwipeable } from "react-swipeable";

export default function MuiImageSlider({ images }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => setIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  // Swipe handlers
  const handlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    trackMouse: true,
  });

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [images, isPaused]);

  if (!images || images.length === 0) return null;

  return (
    <Box
      {...handlers}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      sx={{
        width: "100%",
        maxWidth: "1200px",
        mx: "auto",
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Slider viewport */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 4,
          boxShadow: 3,
          height: { xs: 300, md: 450, lg: 600 },
        }}
      >
        {/* Slides container */}
        <Box
          sx={{
            display: "flex",
            width: `${images.length * 100}%`,
            transform: `translateX(-${(100 / images.length) * index}%)`,
            transition: "transform 0.6s ease",
          }}
        >
          {images.map((img) => (
            <Box
              key={img.id}
              component="img"
              src={img.urls.small}
              alt={img.alt_description || img.user.name}
              loading="lazy"
              sx={{
                width: `${100 / images.length}%`,
                height: "100%",
                objectFit: "cover",
              }}
            />
          ))}
        </Box>

        {/* Overlay caption */}
        <Box
          sx={{
            position: "absolute",
            bottom: 48,
            left: 0,
            width: "100%",
            bgcolor: "rgba(0,0,0,0.4)",
            color: "white",
            p: 1,
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          {images[index]?.user?.name}
        </Box>

        {/* Controls */}
        <IconButton
          onClick={prevSlide}
          aria-label="Previous Slide"
          sx={{
            position: "absolute",
            top: "50%",
            left: 16,
            transform: "translateY(-50%)",
            bgcolor: "white",
            "&:hover": { bgcolor: "grey.200" },
            zIndex: 10,
          }}
        >
          ◀
        </IconButton>
        <IconButton
          onClick={nextSlide}
          aria-label="Next Slide"
          sx={{
            position: "absolute",
            top: "50%",
            right: 16,
            transform: "translateY(-50%)",
            bgcolor: "white",
            "&:hover": { bgcolor: "grey.200" },
            zIndex: 10,
          }}
        >
          ▶
        </IconButton>

        {/* Dots */}
        <Box
          sx={{
            position: "absolute",
            bottom: 16,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: 1,
          }}
        >
          {images.map((_, i) => (
            <Box
              key={i}
              onClick={() => setIndex(i)}
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                cursor: "pointer",
                bgcolor: i === index ? "primary.main" : "grey.400",
                transition: "all 0.3s",
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
