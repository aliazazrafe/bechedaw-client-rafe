const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
let cache = { token: null, at: 0 };
async function token() {
  if (cache.token && Date.now() - cache.at < 4 * 60 * 1000) return cache.token;
  const r = await fetch('/api/auth/token', { credentials: 'include' });
  if (!r.ok) return null;
  const { token } = await r.json();
  cache = { token, at: Date.now() };
  return token;
}
export const clearToken = () => (cache = { token: null, at: 0 });
export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) { const t = await token(); if (t) headers.Authorization = `Bearer ${t}`; }
  const res = await fetch(BASE + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const publicApi = (p, o) => api(p, { ...o, auth: false });
