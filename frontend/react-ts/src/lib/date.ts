// "2026-12-25" -> Date (waktu lokal)
export function parseDate(value: string): Date | undefined {
    if (!value) return undefined;
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
}

// Date -> "2026-12-25"
export function formatDate(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

// "2026-12-25" -> "25 Desember 2026"
export function displayDate(value: string): string {
    const date = parseDate(value);
    return date
        ? date.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
        : "";
}