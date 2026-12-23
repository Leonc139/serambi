import Button from "@/components/ui/button/Button";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import { formatDate, parseDate } from "@/lib/date";
import { DayPicker, type DateRange, type DropdownProps } from "@daypicker/react";
import { id } from "@daypicker/react/locale";
import "@daypicker/react/style.css";
import { useState } from "react";

type DateRangeDialogProps = {
    open: boolean
    from: string
    to: string
    onApply: (from: string, to: string) => void
    onClose: () => void
}

export default function DateRangeDialog({ open, from, to, onApply, onClose }: DateRangeDialogProps) {
    return (
        <Modal open={open} title="Filter tanggal" onClose={onClose}>
            <DateRangeForm from={from} to={to} onApply={onApply} />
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

// dibuat ulang setiap dialog dibuka, jadi isiannya selalu mulai dari filter yang sedang aktif
function DateRangeForm({ from, to, onApply }: Pick<DateRangeDialogProps, "from" | "to" | "onApply">) {
    const [range, setRange] = useState<DateRange | undefined>({ from: parseDate(from), to: parseDate(to) })

    return (
        <div className="flex flex-col gap-4">
            <DayPicker
                mode="range"
                locale={id}
                selected={range}
                onSelect={setRange}
                defaultMonth={range?.from}
                disabled={{ after: new Date() }}
                captionLayout="dropdown"
                reverseYears
                components={{ Dropdown: CalendarDropdown }}
                startMonth={new Date(new Date().getFullYear() - 5, 0)}
                endMonth={new Date()}
            />

            <div className="flex w-full justify-between gap-2">
                <Button variant="secondary" onClick={() => onApply("", "")}>Reset</Button>
                <Button
                    disabled={!range?.from}
                    onClick={() => {
                        if (!range?.from) return
                        // klik satu tanggal saja = pesanan di hari itu saja
                        onApply(formatDate(range.from), formatDate((range.to ?? range.from)))
                    }}
                >
                    Terapkan
                </Button>
            </div>
        </div>
    )
}
