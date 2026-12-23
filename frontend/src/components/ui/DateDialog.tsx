import Button from "@/components/ui/button/Button";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import { formatDate, parseDate } from "@/lib/date";
import { DayPicker, type DateRange, type DropdownProps } from "@daypicker/react";
import { id } from "@daypicker/react/locale";
import "@daypicker/react/style.css";
import { useState } from "react";

type DateDialogProps = {
    open: boolean
    title: string
    mode: "single" | "range"
    from: string
    to?: string
    onApply: (from: string, to: string) => void
    onClose: () => void
}

export default function DateDialog({ open, title, mode, from, to, onApply, onClose }: DateDialogProps) {
    return (
        <Modal open={open} title={title} onClose={onClose}>
            <DateForm mode={mode} from={from} to={to} onApply={onApply} />
        </Modal>
    )
}

// pilihan bulan & tahun di kalender memakai Select milik kita supaya tampilannya seragam
function CalendarDropdown({ options, ...selectProps }: DropdownProps) {
    return (
        <div className="w-fit">
            <Select {...selectProps} className="py-1 text-sm font-medium">
                {options?.map((option) => (
                    <option key={option.value} value={option.value} disabled={option.disabled}>
                        {option.label}
                    </option>
                ))}
            </Select>
        </div>
    )
}

// dibuat ulang setiap dialog dibuka, jadi isiannya selalu mulai dari nilai yang sedang aktif
function DateForm({ mode, from, to = "", onApply }: Pick<DateDialogProps, "mode" | "from" | "to" | "onApply">) {
    const [range, setRange] = useState<DateRange | undefined>({ from: parseDate(from), to: parseDate(to) })

    const today = new Date()
    const calendar = {
        locale: id,
        disabled: { after: today },
        captionLayout: "dropdown",
        reverseYears: true,
        startMonth: new Date(today.getFullYear() - 5, 0),
        endMonth: today,
        defaultMonth: range?.from,
        components: { Dropdown: CalendarDropdown },
    } as const

    function apply() {
        if (!range?.from) return
        const start = formatDate(range.from)
        // satu tanggal saja: tanggal akhir sama dengan tanggal awal
        onApply(start, range.to ? formatDate(range.to) : start)
    }

    return (
        <div className="flex flex-col gap-4">
            {mode === "range" ? (
                <DayPicker mode="range" selected={range} onSelect={setRange} {...calendar} />
            ) : (
                <DayPicker mode="single" selected={range?.from} onSelect={(date) => setRange({ from: date })} {...calendar} />
            )}

            <div className="flex justify-between gap-2">
                <Button variant="secondary" onClick={() => onApply("", "")}>Reset</Button>
                <Button disabled={!range?.from} onClick={apply}>Terapkan</Button>
            </div>
        </div>
    )
}
