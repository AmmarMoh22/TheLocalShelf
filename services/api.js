const BASE_URL = "https://openlibrary.org";

export const searchBooks = (query, limit = 20) => {
  return fetch(
    `${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=${limit}`,
  )
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => data.docs || [])
    .catch((err) => {
      console.error("Search error:", err);
      return [];
    });
};

export const getBookDetails = (workKey) => {
  const id = workKey.replace("/works/", "");
  return fetch(`${BASE_URL}/works/${id}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .catch((err) => {
      console.error("Details error:", err);
      return null;
    });
};

export const getCoverUrl = (coverId) => {
  if (!coverId) return "https://via.placeholder.com/150x200?text=No+Cover";
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
};

export const getTrendingBooks = () => {
  return fetch(`${BASE_URL}/subjects/fiction.json?limit=20`)
    .then((res) => res.json())
    .then((data) => data.works || [])
    .catch(() => []);
};
