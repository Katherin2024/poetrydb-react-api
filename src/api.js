const BASE_URL = "https://poetrydb.org";

export async function getAuthors() {
  const res = await fetch(`${BASE_URL}/author`);
  const data = await res.json();
  return data.authors || [];
}

export async function getPoemsByAuthor(author) {
  const res = await fetch(`${BASE_URL}/author/${author}`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function getPoemsByTitle(title) {
  const res = await fetch(`${BASE_URL}/title/${title}`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function getPoemByTitle(title) {
  const res = await fetch(`${BASE_URL}/title/${title}`);
  const data = await res.json();
  return data[0];
}
