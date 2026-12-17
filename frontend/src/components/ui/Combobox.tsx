import { useState } from "react";
import Input from "@/components/ui/Input";
import clsx from "clsx";

export type ComboboxOption = {
    value: string;
    label: string;
}

type ComboboxProps = {
    id: string;
    "aria-label"?: string | undefined;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
    options: ComboboxOption[];
    value: string;
    draftLabel?: string | undefined;
    onChange: (value: string) => void;
    placeholder?: string | undefined;
    onCreate?: ((label: string) => void) | undefined;
}

export default function Combobox({ id, options, value, draftLabel, onChange, placeholder, onCreate, ...fieldProps }: ComboboxProps) {
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [query, setQuery] = useState<string | null>(null);

    const listboxId = `${id}-listbox`;
    const optionId = (index: number) => `${id}-option-${index}`;

    // data turunan, jangan jadikan state
    const selected = options.find((option) => option.value === value);
    const currentLabel = draftLabel ?? selected?.label ?? "";
    const trimmed = (query ?? "").trim();
    const keyword = trimmed.toLowerCase();
    const filtered = options.filter((option) => option.label.toLowerCase().includes(keyword));

    // boleh membuat kalau ada yang diketik dan belum ada yang namanya persis sama
    const canCreate =
        onCreate !== undefined &&
        trimmed !== "" &&
        !options.some((option) => option.label.toLowerCase() === keyword);

    // jumlah baris di daftar: hasil saringan + (kalau ada) pilihan "Buat"
    const itemCount = filtered.length + (canCreate ? 1 : 0);

    // sorotan tidak boleh keluar dari daftar yang sedang tampil
    const active = Math.min(activeIndex, itemCount - 1);

    const close = () => {
        setOpen(false);
        setQuery(null);
    };

    const handleSelect = (option: ComboboxOption) => {
        onChange(option.value);
        close();
    };

    const handleChoose = (index: number) => {
        const option = filtered[index];
        if (option) {
            handleSelect(option);
        } else if (canCreate && onCreate) {
            onCreate(trimmed);
            close();
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex(Math.min(active + 1, itemCount - 1));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex(Math.max(active - 1, 0));
        } else if (event.key === "Enter" && open) {
            event.preventDefault();          // jangan kirim form saat memilih
            if (itemCount > 0) handleChoose(active);
        } else if (event.key === "Escape") {
            close();
        }
    };

    const openList = (input: HTMLInputElement) => {
        if (open) return; // sudah terbuka: jangan reset yang sedang diketik

        setOpen(true);
        setQuery(null);
        input.select();   // seluruh teks terseleksi

        // sorotan mulai dari pilihan saat ini, bukan baris pertama
        setActiveIndex(Math.max(options.findIndex((option) => option.value === value), 0));
    };

    return (
        <div
            className="relative"
            onBlur={(event) => {
                // fokus berpindah ke luar komponen ini → tutup
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    close();
                }
            }}
        >
            <Input
                {...fieldProps}
                id={id}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={open && itemCount > 0 ? optionId(active) : undefined}
                autoComplete="off"
                placeholder={placeholder}
                value={open && query !== null ? query : currentLabel}
                onFocus={(event) => openList(event.currentTarget)}
                onClick={(event) => openList(event.currentTarget)}
                onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                    setOpen(true);
                }}
                onKeyDown={handleKeyDown}
            />

            {open && (
                <ul
                    id={listboxId}
                    role="listbox"
                    onMouseDown={(event) => event.preventDefault()}
                    className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900"
                >
                    {itemCount === 0 ? (
                        <li className="px-3 py-2 text-sm text-gray-400 dark:text-gray-500">Tidak ada hasil</li>
                    ) : (
                        <>
                            {filtered.map((option, index) => (
                                <li
                                    key={option.value}
                                    id={optionId(index)}
                                    role="option"
                                    aria-selected={option.value === value}
                                    onClick={() => handleChoose(index)}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    className={clsx(
                                        "cursor-pointer px-3 py-2",
                                        index === active ? "bg-brand-50 dark:bg-gray-800" : "bg-white dark:bg-gray-900",
                                        option.value === value && "font-medium text-brand-600 dark:text-brand-400",
                                    )}
                                >
                                    {option.label}
                                </li>
                            ))}
                            {canCreate && (
                                <li
                                    id={optionId(filtered.length)}
                                    role="option"
                                    aria-selected={false}
                                    onClick={() => handleChoose(filtered.length)}
                                    onMouseEnter={() => setActiveIndex(filtered.length)}
                                    className={clsx(
                                        "cursor-pointer px-3 py-2 text-brand-600 dark:text-brand-400",
                                        active === filtered.length ? "bg-brand-50 dark:bg-gray-800" : "bg-white dark:bg-gray-900",
                                    )}
                                >
                                    Buat &quot;{trimmed}&quot;
                                </li>
                            )}
                        </>
                    )}
                </ul>
            )}
        </div>
    );
}