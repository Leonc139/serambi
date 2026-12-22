import LoadingState from "@/components/ui/LoadingState";
import { useMe } from "@/features/auth/hooks/useMe";
import { Navigate, Outlet, useLocation } from "react-router";

export default function GuestRoute() {
    const { data: user, isPending } = useMe();
    const location = useLocation();

    if (isPending) return <LoadingState />

    if (user) return <Navigate to={location.state?.from ?? "/"} replace />

    return <Outlet />
}