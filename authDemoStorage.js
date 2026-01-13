const KEY = "tf_auth_demo_user";

export function getAuthUser() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

export function setAuthUser(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function clearAuthUser() {
  localStorage.removeItem(KEY);
}
