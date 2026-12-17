import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useMe } from "@/features/auth/hooks/useMe";
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute() {
    const { data: user, isPending, error } = useMe();

    if (isPending) return <LoadingState />

    if (error) return <ErrorState message={error.message} />

    if (!user) return <Navigate to="/login" replace />

    return <Outlet />
}