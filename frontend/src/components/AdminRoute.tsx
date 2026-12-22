import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useMe } from "@/features/auth/hooks/useMe";
import { Navigate, Outlet, useLocation } from "react-router";

export default function AdminRoute() {
    const { data: user, isPending, error } = useMe();
    const location = useLocation();

    if (isPending) return <LoadingState />

    if (error) return <ErrorState message={error.message} />

    if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />

    if (user?.role !== "admin") {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}