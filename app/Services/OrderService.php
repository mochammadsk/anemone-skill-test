<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderService
{
    public function paginate(Request $request, User $user)
    {
        $perPage = (int) $request->query('per_page', 10);
        $perPage = max(1, min(100, $perPage));

        $query = Order::query()
            ->with([
                'outlet:id,name,email,role',
                'items.product:id,name'
            ])
            ->orderBy('id', 'desc');

        if ($user->role === 'Outlet') {
            $query->where('outlet_id', $user->id);
        }

        return $query->paginate($perPage);
    }

    public function createOrder(int $outletId, array $items): Order
    {
        $items = collect($items);

        $productIds = $items->pluck('product_id')->unique()->values();

        return DB::transaction(function () use ($outletId, $items, $productIds) {

            $products = Product::whereIn('id', $productIds)
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $totalPrice = 0;

            foreach ($items as $item) {
                $product = $products->get($item['product_id']);

                if (!$product) {
                    throw ValidationException::withMessages([
                        'items' => ['Product tidak ditemukan.'],
                    ]);
                }

                if ($product->stock < $item['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => ["Stock tidak cukup untuk produk: {$product->name}"],
                    ]);
                }

                $totalPrice += $product->price * $item['quantity'];
            }

            $order = Order::create([
                'outlet_id' => $outletId,
                'total_price' => $totalPrice,
                'status' => 'pending',
            ]);

            foreach ($items as $item) {
                $product = $products->get($item['product_id']);

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                ]);

                $product->decrement('stock', $item['quantity']);
            }

            return $order;
        });
    }

    public function updateStatus(int $orderId, string $status): Order
    {
        $allowed = ['pending', 'completed'];

        if (!in_array($status, $allowed, true)) {
            throw ValidationException::withMessages([
                'status' => ['Invalid status.'],
            ]);
        }

        $order = Order::findOrFail($orderId);

        $order->update([
            'status' => $status,
        ]);

        return $order;
    }
}
