import LoadingState from "@/components/ui/LoadingState";
import { useMe } from "@/features/auth/hooks/useMe";
import { Navigate, Outlet } from "react-router";

export default function GuestRoute() {
    const { data: user, isPending } = useMe();

    if (isPending) return <LoadingState />

    if (user) return <Navigate to="/" replace />

    return <Outlet />
}