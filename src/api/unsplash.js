const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

// ---------------- Fetch ảnh theo từ khóa ----------------
export async function fetchUnsplashImages(query = "popular") {
  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&per_page=12&client_id=${ACCESS_KEY}`
  );
  const data = await res.json();
  // ✅ Trả object có key results để thống nhất định dạng
  return { results: data.results || [] };
}

// ---------------- Fetch ảnh theo user (nếu không tìm thấy từ khóa) ----------------
export async function fetchUserImages(query) {
  const userRes = await fetch(
    `https://api.unsplash.com/search/users?query=${query}&client_id=${ACCESS_KEY}`
  );
  const userData = await userRes.json();

  if (userData.results?.length) {
    const username = userData.results[0].username;
    const photosRes = await fetch(
      `https://api.unsplash.com/users/${username}/photos?per_page=12&client_id=${ACCESS_KEY}`
    );
    const data = await photosRes.json();

    // ✅ Unsplash trả về mảng nên ta wrap lại cho đồng bộ
    return { results: data || [] };
  }

  return { results: [] };
}
