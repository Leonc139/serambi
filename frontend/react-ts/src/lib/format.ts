export const capitalize = (text: string): string => {
    const letter = text.charAt(0).toUpperCase();
    const optionCapitalize = letter + text.slice(1);

    return optionCapitalize
}