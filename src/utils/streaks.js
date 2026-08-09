const KEY = "pph_streaks";

const load = () => JSON.parse(localStorage.getItem(KEY) || "{}");
const save = (data) => localStorage.setItem(KEY, JSON.stringify(data));

const todayStr = () => new Date().toISOString().slice(0, 10);
const yesterdayStr = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
};

// Call this whenever a student completes a meaningful activity (test taken, practice session, etc.)
export function recordActivity(userId) {
  const all = load();
  const entry = all[userId] || { currentStreak: 0, longestStreak: 0, lastActiveDate: null, activityDates: [] };

  const today = todayStr();
  if (entry.lastActiveDate === today) {
    save({ ...all, [userId]: entry });
    return entry;
  }

  if (entry.lastActiveDate === yesterdayStr()) {
    entry.currentStreak += 1;
  } else {
    entry.currentStreak = 1;
  }
  entry.longestStreak = Math.max(entry.longestStreak, entry.currentStreak);
  entry.lastActiveDate = today;
  entry.activityDates = [...(entry.activityDates || []), today].slice(-30);

  all[userId] = entry;
  save(all);
  return entry;
}

export function getStreak(userId) {
  const all = load();
  const entry = all[userId] || { currentStreak: 0, longestStreak: 0, lastActiveDate: null, activityDates: [] };
  // If last active wasn't today or yesterday, streak is broken (reset display to 0 but keep longest)
  const today = todayStr();
  const yesterday = yesterdayStr();
  if (entry.lastActiveDate !== today && entry.lastActiveDate !== yesterday) {
    return { ...entry, currentStreak: 0 };
  }
  return entry;
}
