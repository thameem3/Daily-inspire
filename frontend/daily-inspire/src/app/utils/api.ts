const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("Missing NEXT_PUBLIC_API_URL in .env.local");
}

export async function apiFetch(endpoint: string, options: RequestInit = {}, requireAuth: boolean = true) {
  const url = `${API_URL}/${endpoint}`;

  const token = requireAuth && typeof window !== "undefined"
    ? localStorage.getItem("token")
    : null;

  try {
    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
      ...options,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || `API Error: ${res.status}`);
    }

    return res.json();
  } catch (err: any) {
    console.error("API Fetch Error:", err.message);
    throw err;
  }
}
