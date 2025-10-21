// src/utils/normalizeImages.js
export function normalizeImages(data, slidesPerView = 3) {
  if (!data) return [];

  // Nếu Unsplash trả về dạng { results: [...] } thì lấy results
  const raw = Array.isArray(data) ? data : data.results || [];

  // Lọc bỏ phần tử không hợp lệ
  const validImages = raw.filter((img) => img && (img.urls?.small || img.src));

  // Làm tròn số lượng để chia hết cho slidesPerView
  const totalUsable =
    Math.floor(validImages.length / slidesPerView) * slidesPerView;

  // Cắt mảng hợp lệ
  const usable = validImages.slice(0, totalUsable);

  // Chuẩn hóa về format chung
  return usable.map((img) => ({
    src: img.urls?.small || img.src,
    alt: img.alt_description || img.alt || "Ảnh",
    title:
      img.description ||
      img.alt_description ||
      (img.user?.name ? `Ảnh của ${img.user.name}` : "Ảnh không tiêu đề"),
    user: img.user ? { name: img.user.name || "Anonymous" } : null,
    date: img.created_at
      ? new Date(img.created_at).toLocaleDateString("vi-VN")
      : "",
    category: img.topic_submissions
      ? Object.keys(img.topic_submissions)[0] || ""
      : "",
  }));
}
