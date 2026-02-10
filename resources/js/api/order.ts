import { apiFetch } from './http';

export type OrderItemPayload = {
    product_id: number;
    quantity: number;
};

export type CreateOrderPayload = {
    items: OrderItemPayload[];
};

export type CreateOrderResponse = {
    success: boolean;
    message: string;
    data: {
        id: number;
        outlet_id: number;
        total_price: number;
        status: string;
        created_at?: string;
        items: Array<{
            id: number;
            product_id: number;
            quantity: number;
            price: number;
            product?: {
                id: number;
                name: string;
            };
        }>;
    };
};

export type Order = {
    id: number;
    outlet_id: number;
    total_price: number;
    status: 'pending' | 'completed' | string;
    created_at?: string;

    outlet?: {
        id: number;
        name: string;
        email: string;
        role: string;
    };

    items: Array<{
        id: number;
        product_id: number;
        quantity: number;
        price: number;
        product?: {
            id: number;
            name: string;
        };
    }>;
};

export type LaravelPagination<T> = {
    current_page: number;
    data: T[];
    last_page: number;
    per_page: number;
    total: number;
};

export type OrderIndexResponse = {
    success: boolean;
    data: LaravelPagination<Order>;
};

export type UpdateOrderStatusResponse = {
    success: boolean;
    message: string;
    data: Order;
};

export async function getOrders(page = 1, perPage = 10) {
    return apiFetch<OrderIndexResponse>(`/orders?page=${page}&per_page=${perPage}`, { method: 'GET' });
}

export async function createOrder(payload: CreateOrderPayload) {
    return apiFetch<CreateOrderResponse>('/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

export async function updateOrderStatus(orderId: number, status: string) {
    return apiFetch<UpdateOrderStatusResponse>(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
    });
}
