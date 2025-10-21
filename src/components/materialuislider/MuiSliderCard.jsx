import { useState } from "react";
import { Box, Typography } from "@mui/material";

export default function MuiSliderCard({ img }) {
  if (!img) return null;
  const { src, alt, user, date, title, category } = img;
  const [loaded, setLoaded] = useState(false);

  return (
    <Box
      sx={{
        position: "relative",
        flex: "1 1 0%",
        borderRadius: 3,
        overflow: "hidden",
        cursor: "pointer",
        bgcolor: "#111",
        transition: "box-shadow 0.4s ease",
        "&:hover": { zIndex: 2 },
        // 🔹 Chiều cao đồng bộ Tailwind
        height: "100%",
        maxHeight: "none",
      }}
    >
      {/* Inner wrapper */}
      <Box
        sx={{
          width: "100%",
          height: "100%",
          transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
          "&:hover": { transform: "scale(1.03)" },
          position: "relative",
        }}
      >
        {/* ẢNH */}
        <Box
          component="img"
          src={src}
          alt={alt || "Ảnh"}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.8s ease-in-out, transform 0.7s ease",
            transform: loaded ? "scale(1)" : "scale(1.03)",
          }}
        />

        {/* Lớp phủ */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.4) 60%, transparent 100%)",
          }}
        />

        {/* Overlay text */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            p: 2.5,
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            minHeight: 150,
          }}
        >
          {(date || user?.name) && (
            <Typography
              variant="body2"
              sx={{
                color: "#d1d5db",
                mb: 0.5,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                fontSize: 14,
                lineHeight: "20px",
                height: 20,
              }}
            >
              {date && `${date} `}
              {user?.name && (
                <>
                  by{" "}
                  <Box
                    component="span"
                    sx={{ color: "#facc15", fontWeight: 500 }}
                  >
                    {user.name}
                  </Box>
                </>
              )}
            </Typography>
          )}

          {title && (
            <Typography
              variant="h6"
              title={title}
              sx={{
                fontWeight: "bold",
                lineHeight: "22px",
                mb: 0.5,
                fontSize: { xs: 18, sm: 20 },
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                textOverflow: "ellipsis",
                minHeight: 44,
              }}
            >
              {title}
            </Typography>
          )}

          {category ? (
            <Typography
              variant="caption"
              sx={{
                textTransform: "uppercase",
                color: "#facc15",
                fontWeight: 600,
                fontSize: 12,
                letterSpacing: 0.5,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                height: 18,
                lineHeight: "18px",
              }}
            >
              {category}
            </Typography>
          ) : (
            <Box sx={{ height: 18 }} />
          )}
        </Box>
      </Box>
    </Box>
  );
}
