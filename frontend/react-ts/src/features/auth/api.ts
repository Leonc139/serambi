import { userSchema, type ChangePasswordInput, type DeleteAccountInput, type LoginInput, type RegisterInput, type User } from "@/features/auth/schema";
import { errorMessage, request } from "@/lib/request";

const AUTH_URL = `${import.meta.env.VITE_API_URL}/auth`

export async function login(input: LoginInput): Promise<User> {
    const response = await request(`${AUTH_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal masuk"))

    const data = await response.json()

    return userSchema.parse(data)
}

export async function register(input: RegisterInput): Promise<User> {
    const response = await request(`${AUTH_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mendaftar"))

    const data = await response.json()

    return userSchema.parse(data)
}

export async function logout(): Promise<void> {
    const response = await request(`${AUTH_URL}/logout`, {
        method: 'POST'
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal keluar"))
}

export async function getMe(): Promise<User | null> {
    const response = await request(`${AUTH_URL}/me`);

    if (response.status === 401) return null
    if (!response.ok) throw new Error(await errorMessage(response, "Gagal memeriksa login"))

    const data = await response.json()

    return userSchema.parse(data)
}

export async function changePassword(input: ChangePasswordInput): Promise<void> {
    const { currentPassword, newPassword } = input;

    const response = await request(`${AUTH_URL}/password`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ currentPassword, newPassword }),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengganti password"))
}

export async function deleteAccount(input: DeleteAccountInput): Promise<void> {
    const response = await request(`${AUTH_URL}/account`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal menghapus akun"))
}   