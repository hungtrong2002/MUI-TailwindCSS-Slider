// MuiSliderDots.jsx
import React from "react";
import { Box } from "@mui/material";

export default function MuiSliderDots({ total, currentIndex, onSelect }) {
  return (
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
      {Array.from({ length: total }).map((_, i) => (
        <Box
          key={i}
          onClick={() => onSelect(i + 1)}
          sx={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            transition: "all 0.3s",
            bgcolor: i + 1 === currentIndex ? "#facc15" : "#d1d5db",
            transform: i + 1 === currentIndex ? "scale(1.25)" : "scale(1)",
            cursor: "pointer",
            "&:hover": { bgcolor: "#e5e7eb" },
          }}
        />
      ))}
    </Box>
  );
}
