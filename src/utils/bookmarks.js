const KEY = "pph_bookmarks";

const load = () => JSON.parse(localStorage.getItem(KEY) || "{}");
const save = (data) => localStorage.setItem(KEY, JSON.stringify(data));

export function getBookmarks(userId) {
  const all = load();
  return all[userId] || [];
}

export function isBookmarked(userId, itemId) {
  return getBookmarks(userId).some((b) => b.id === itemId);
}

export function toggleBookmark(userId, item) {
  const all = load();
  const list = all[userId] || [];
  const exists = list.find((b) => b.id === item.id);
  const updated = exists ? list.filter((b) => b.id !== item.id) : [...list, item];
  all[userId] = updated;
  save(all);
  return updated;
}
