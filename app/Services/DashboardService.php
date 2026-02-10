<?php

namespace App\Services;

use App\Models\Order;

class DashboardService
{
    public function getOrderSummary(): array
    {
        $totalOrders = Order::count();
        $totalSales = (int) Order::sum('total_price');

        $statusSummary = Order::selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return [
            'total_orders' => $totalOrders,
            'total_sales' => $totalSales,
            'status_summary' => [
                'pending' => (int) ($statusSummary['pending'] ?? 0),
                'completed' => (int) ($statusSummary['completed'] ?? 0),
            ],
        ];
    }
}
