const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getItems() {
    const res = await fetch(`${API_URL}/items`, { cache: "no-store" });
    return res.json();
}

export async function getItem(id) {
    const res = await fetch(`${API_URL}/items/${id}`, { cache: "no-store" });
    return res.json();
}

export async function addItem(data) {
    await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
}
