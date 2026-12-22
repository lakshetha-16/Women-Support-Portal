export const CATEGORIES = { Rights: "Women's Rights", Scheme: 'Government Schemes',
  Helpline: 'Helplines', Organization: 'Support Organizations' };

export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(import.meta.env.VITE_API_URL + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) {
    if (res.status === 401 && token) { localStorage.removeItem('token'); window.location.assign('/admin/login'); }
    throw new Error(data.message);
  }
  return data;
}
