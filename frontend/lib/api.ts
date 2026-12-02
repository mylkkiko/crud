
export async function apiFetch<T>(path: string, requestSettings?: RequestInit): Promise<T> {
    const url = `${process.env.NEXT_PUBLIC_API_URL}${path}`;
    const res = await fetch(url, {
        ...requestSettings,
        headers: {
            "Content-Type": "application/json",
            ...requestSettings?.headers
        },
    });
    if (!res.ok) {
        let message = "Request failed";
        try {
            const body = await res.json();
            message = body.error ?? message;
        } catch {}
        throw new Error(message);
    }
    return res.json();
}