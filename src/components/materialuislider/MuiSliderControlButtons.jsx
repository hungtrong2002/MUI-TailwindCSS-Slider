import React from "react";
import { Box, IconButton } from "@mui/material";

export default function MuiSliderControlButtons({ onPrev, onNext }) {
  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100vw",
        height: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <IconButton
        onClick={onPrev}
        aria-label="Previous"
        disableRipple
        sx={{
          pointerEvents: "auto",
          bgcolor: "#facc15",
          "&:hover": { bgcolor: "#fbbf24", transform: "scale(1.05)" },
          color: "black",
          fontWeight: "bold",
          width: { xs: 44, sm: 48 }, // giống Tailwind w-11, w-12
          height: { xs: 80, sm: 96, md: 112 }, // giống h-20, h-24, h-28
          borderRadius: 3, // bo góc mềm
          boxShadow: 3,
          ml: { xs: 1, sm: 3 },
          transition: "all 0.25s ease",
        }}
      >
        ❮
      </IconButton>

      <IconButton
        onClick={onNext}
        aria-label="Next"
        disableRipple
        sx={{
          pointerEvents: "auto",
          bgcolor: "#facc15",
          "&:hover": { bgcolor: "#fbbf24", transform: "scale(1.05)" },
          color: "black",
          fontWeight: "bold",
          width: { xs: 44, sm: 48 },
          height: { xs: 80, sm: 96, md: 112 },
          borderRadius: 3,
          boxShadow: 3,
          mr: { xs: 1, sm: 3 },
          transition: "all 0.25s ease",
        }}
      >
        ❯
      </IconButton>
    </Box>
  );
}
