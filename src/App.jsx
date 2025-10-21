import React, { useState } from "react";
import SearchBox from "./components/SearchBox";
import TailwindImageSlider from "./components/tailwindcssslider/TailwindImageSlider";
import MuiImageSlider from "./components/materialuislider/MuiImageSlider";
import { useUnsplashImages } from "./hooks/useUnsplashImages";

function App() {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const { images, loading } = useUnsplashImages(query);

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br from-[#dbeafe]/80 via-[#f1f5f9]/90 to-[#e0f2fe]/90
        relative overflow-hidden
      "
    >
      {/* --- Lớp ánh sáng overlay nhẹ --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.8)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="relative flex flex-col items-center pt-8">
        {/* --- Tabs chọn slider --- */}
        <div className="w-full max-w-[1280px] mx-auto flex justify-center mb-4">
          <div className="flex gap-6 border-b border-gray-300 text-sm font-semibold backdrop-blur-sm bg-white/40 px-6 py-2 rounded-xl shadow-sm">
            <button
              onClick={() => setTab(0)}
              className={`pb-1 ${
                tab === 0
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              TAILWIND SLIDER
            </button>
            <button
              onClick={() => setTab(1)}
              className={`pb-1 ${
                tab === 1
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              MUI SLIDER
            </button>
          </div>
        </div>

        {/* --- Ô tìm kiếm --- */}
        <SearchBox query={query} setQuery={setQuery} />

        {/* --- Vùng slider + spinner overlay --- */}
        <div className="w-full flex justify-center">
          <div className="relative w-full max-w-[1280px]">
            {/* Slider (Tailwind hoặc MUI) */}
            <div
              className={`transition-all duration-500 ${
                loading ? "opacity-50 blur-[1px]" : "opacity-100 blur-0"
              }`}
            >
              {tab === 0 && <TailwindImageSlider images={images} />}
              {tab === 1 && <MuiImageSlider images={images} />}
            </div>

            {/* Overlay spinner */}
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-[2px] z-10 rounded-2xl">
                <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-500 border-solid shadow-lg"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
