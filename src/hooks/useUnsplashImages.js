import { useState, useEffect } from "react";
import { normalizeImages } from "../utils/normalizeImages";
import { fetchUnsplashImages, fetchUserImages } from "../api/unsplash";
import { useDebounce } from "./useDebounce";

export function useUnsplashImages(query) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 500); // 👈 debounce 500ms

  useEffect(() => {
    if (debouncedQuery.trim() !== "" || images.length === 0) {
      fetchData(debouncedQuery || "popular");
    }
  }, [debouncedQuery]);

  const fetchData = async (keyword) => {
    try {
      setLoading(true);
      let data = await fetchUnsplashImages(keyword);

      if (!data.results?.length && keyword) {
        data = await fetchUserImages(keyword);
      }

      setImages(normalizeImages(data, 3));
    } catch (err) {
      console.error("❌ Lỗi khi tải ảnh:", err);
    } finally {
      setLoading(false);
    }
  };

  return { images, loading, refetch: () => fetchData(debouncedQuery) };
}
