import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";
import SearchBox from "./components/SearchBox";
import TailwindImageSlider from "./components/TailwindImageSlider";
import MuiImageSlider from "./components/MuiImageSlider";
import SliderSwitcherTabs from "./components/SliderSwitcherTabs";
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
function App() {
  const [tab, setTab] = useState(0);
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchImages = async () => {
      try {
        let url = "";
        if (query) {
          // Tìm ảnh theo query
          url = `https://api.unsplash.com/search/photos?query=${query}&per_page=10&client_id=${ACCESS_KEY}`;
          const res = await fetch(url);
          const data = await res.json();
          console.log(data);
          setImages(data.results || []);
        } else {
          // Load ảnh mặc định (popular photos) khi query trống
          url = `https://api.unsplash.com/photos?per_page=10&client_id=${ACCESS_KEY}`;
          const res = await fetch(url);
          const data = await res.json();
          console.log(data);
          setImages(data || []);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchImages();
  }, [query, ACCESS_KEY]);

  return (
    <Box sx={{ width: "100%", py: 4 }}>
      {/* Menu switcher tabs */}
      <SliderSwitcherTabs tab={tab} setTab={setTab} />

      {/* Search chung */}
      <SearchBox query={query} setQuery={setQuery} />

      {/* Slider hiển thị theo tab */}
      {tab === 0 && <TailwindImageSlider images={images} />}
      {tab === 1 && <MuiImageSlider images={images} />}
    </Box>
  );
}

export default App;
