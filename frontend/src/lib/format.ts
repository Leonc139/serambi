export const capitalize = (text: string): string => {
    const letter = text.charAt(0).toUpperCase();
    const optionCapitalize = letter + text.slice(1);

    return optionCapitalize
}

export const formatRupiah = (value: number): string => {
    const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value)

    return rupiah
}