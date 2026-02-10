import { apiFetch } from './http';

export type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
    created_at?: string;
    updated_at?: string;
};

export type ProductIndexResponse = {
    success: boolean;
    data: LaravelPagination<Product>;
};

export type ProductStorePayload = {
    name: string;
    price: number;
    stock: number;
};

export type ProductStoreResponse = {
    success: boolean;
    message: string;
    data: Product;
};

export type LaravelPagination<T> = {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
};

export async function getProducts(page = 1, perPage = 6) {
    return apiFetch<ProductIndexResponse>(`/products?page=${page}&per_page=${perPage}`, {
        method: 'GET',
    });
}

export async function createProduct(payload: ProductStorePayload) {
    return apiFetch<ProductStoreResponse>('/products', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}
