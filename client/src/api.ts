const API_URL = import.meta.env.VITE_API_URL || "";

export type AuthUser = {
  _id: string;
  name: string;
  email: string;
  token: string;
};

export const getUser = (): AuthUser | null => {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
};

export const setUser = (user: AuthUser) =>
  localStorage.setItem("user", JSON.stringify(user));

export const logout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  window.location.href = "/login";
};

export const api = async <T = any>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> => {
  const token = localStorage.getItem("token") || getUser()?.token;
  const res = await fetch(`${API_URL}${path}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) logout();
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
};
