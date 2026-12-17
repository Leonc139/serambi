import { Link } from "react-router"

function NotFoundPage() {
    return (
        <div className="flex flex-col gap-2">
            <span>
                Halaman tidak ditemukan
            </span>
            <Link to="/">
                <span className="underline">Kembali ke daftar</span>
            </Link>
        </div>
    )
}

export default NotFoundPage