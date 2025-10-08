import React, { useState, useEffect } from "react";
import { Box, CircularProgress } from "@mui/material";
import SearchBox from "./components/SearchBox";
import TailwindImageSlider from "./components/TailwindImageSlider";
import MuiImageSlider from "./components/MuiImageSlider";
import SliderSwitcherTabs from "./components/SliderSwitcherTabs";

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

function App() {
  const [tab, setTab] = useState(0);
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // ---------------- Debounced fetch ----------------
  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim() !== "" || images.length === 0) {
        fetchImages();
      }
    }, 500); // đợi 500ms sau khi gõ xong
    return () => clearTimeout(delay);
  }, [query]);

  // ---------------- Fetch logic ----------------
  const fetchImages = async () => {
    try {
      setLoading(true);
      let data;

      // 1️⃣ Tìm ảnh theo nội dung
      let res = await fetch(
        `https://api.unsplash.com/search/photos?query=${
          query || "popular"
        }&per_page=10&client_id=${ACCESS_KEY}`
      );
      data = await res.json();

      // 2️⃣ Nếu không có kết quả → thử tìm theo user
      if (!data.results?.length && query) {
        const userRes = await fetch(
          `https://api.unsplash.com/search/users?query=${query}&client_id=${ACCESS_KEY}`
        );
        const userData = await userRes.json();

        if (userData.results?.length) {
          const username = userData.results[0].username;
          const photosRes = await fetch(
            `https://api.unsplash.com/users/${username}/photos?per_page=10&client_id=${ACCESS_KEY}`
          );
          data = await photosRes.json();
        }
      }

      setImages(data.results || data || []);
    } catch (err) {
      console.error("❌ Lỗi khi tải ảnh:", err);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Render ----------------
  return (
    <Box sx={{ width: "100%", py: 4 }}>
      <SliderSwitcherTabs tab={tab} setTab={setTab} />
      <SearchBox query={query} setQuery={setQuery} />

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {tab === 0 && <TailwindImageSlider images={images} />}
          {tab === 1 && <MuiImageSlider images={images} />}
        </>
      )}
    </Box>
  );
}

export default App;
