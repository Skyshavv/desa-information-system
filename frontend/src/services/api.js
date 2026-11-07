
const API_URL = "http://localhost:3001/api";

export async function loginAdmin(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login gagal.");
  }

  return data;
}

// Fungsi umum untuk komunikasi dengan API
export async function apiRequest(endpoint, options = {}) {
  const token = sessionStorage.getItem("token");

  const response = await fetch(
    `http://localhost:3001/api${endpoint}`,
    {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Terjadi kesalahan pada server.");
  }

  return data;
}