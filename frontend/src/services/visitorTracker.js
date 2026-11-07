
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3001/api"
).replace(/\/+$/, "");

function getVisitorId() {
  let visitorId = localStorage.getItem("visitorId");

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem("visitorId", visitorId);
  }

  return visitorId;
}

export async function trackVisitor() {
  try {
    const visitorId = getVisitorId();

    const response = await fetch(`${API_URL}/visitors`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ visitorId }),
    });

    if (!response.ok) {
      throw new Error("Gagal mencatat pengunjung.");
    }
  } catch (error) {
    console.error("Pencatatan pengunjung gagal:", error);
  }
}
