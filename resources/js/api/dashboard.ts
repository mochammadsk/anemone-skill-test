import { apiFetch } from './http';

export type DashboardSummaryResponse = {
    success: boolean;
    data: {
        total_orders: number;
        total_sales: number;
        status_summary: {
            pending: number;
            completed: number;
        };
    };
};

export async function getDashboardSummary() {
    return apiFetch<DashboardSummaryResponse>('/dashboard', {
        method: 'GET',
    });
}
