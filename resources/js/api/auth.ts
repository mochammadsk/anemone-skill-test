import { apiFetch, setToken } from './http';

export type User = {
    id: number;
    name: string;
    email: string;
    role: 'Head Office' | 'Outlet';
};

export type LoginResponse = {
    success: boolean;
    data: {
        user: User;
        token: string;
    };
};

export type MeResponse = {
    success: boolean;
    data: User;
};

export async function login(email: string, password: string) {
    const res = await apiFetch<LoginResponse>('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });

    const token = res.data.token;
    const user = res.data.user;

    setToken(token);

    return { token, user };
}

export async function me() {
    return apiFetch<MeResponse>('/me', {
        method: 'GET',
    });
}

export async function logout() {
    const res = await fetch('/api/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
            Accept: 'application/json',
        },
    });

    if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || 'Logout failed');
    }

    return true;
}
