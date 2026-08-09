const KEYS = {
  USERS: "pph_users",
  CURRENT_USER: "pph_current_user",
  RESULTS: "pph_test_results",
  COMPANIES: "pph_companies_admin"
};

export const getUsers = () => JSON.parse(localStorage.getItem(KEYS.USERS) || "[]");
export const saveUsers = (users) => localStorage.setItem(KEYS.USERS, JSON.stringify(users));

export const getCurrentUser = () => JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
export const setCurrentUser = (user) => localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
export const clearCurrentUser = () => localStorage.removeItem(KEYS.CURRENT_USER);

export const getResults = () => JSON.parse(localStorage.getItem(KEYS.RESULTS) || "[]");
export const saveResult = (result) => {
  const all = getResults();
  all.push(result);
  localStorage.setItem(KEYS.RESULTS, JSON.stringify(all));
};
export const getResultsForUser = (userId) => getResults().filter((r) => r.userId === userId);

export default KEYS;
