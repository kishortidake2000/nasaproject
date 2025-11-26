

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8080/api/apod";

export async function fetchToday() {
  const res = await fetch(`${API_BASE}/today`);
  return res.json();
}

export async function fetchByDate(date) {
  const res = await fetch(`${API_BASE}?date=${date}`);
  return res.json();
}

export async function fetchGallery(count = 12) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);

    try {
      const res = await fetchByDate(dateStr);
      arr.push(res);
    } catch {}
  }
  return arr;
}
