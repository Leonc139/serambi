export const request = async (url: string, options?: RequestInit): Promise<Response> => {
    try {
        return await fetch(url, { ...options, credentials: "include" });
    } catch {
        throw new Error("Tidak dapat terhubung ke server");

    }
}

export async function errorMessage(response: Response, fallback: string): Promise<string> {
    try {
        const body = await response.json();
        return typeof body.message === "string" ? body.message : fallback;
    } catch {
        return fallback;
    }
}