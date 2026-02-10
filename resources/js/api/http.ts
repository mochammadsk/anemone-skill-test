const API_BASE_URL = '/api';

export function getToken(): string | null {
    return localStorage.getItem('token');
}

export function setToken(token: string): void {
    localStorage.setItem('token', token);
}

export function clearToken(): void {
    localStorage.removeItem('token');
}

type ApiFetchOptions = RequestInit & {
    headers?: Record<string, string>;
};

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
    const token = getToken();

    const res = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(options.headers || {}),
        },
    });

    const contentType = res.headers.get('content-type');

    if (!contentType || !contentType.includes('application/json')) {
        const text = await res.text();
        throw new Error(`Response is not JSON: ${text.slice(0, 120)}...`);
    }

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data?.message || 'Request failed');
    }

    return data as T;
}
