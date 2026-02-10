<?php

namespace App\Http\Controllers\Api;

use App\Models\Order;
use App\Http\Controllers\Controller;
use App\Services\OrderService;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function __construct(private OrderService $orderService) {}

    public function index(Request $request)
    {
        $user = $request->user();

        $orders = $this->orderService->paginate($request, $user);

        return response()->json([
            'success' => true,
            'data' => $orders,
        ]);
    }

    public function store(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
        ]);

        $order = $this->orderService->createOrder($user->id, $request->items);

        $order->load(['items.product:id,name', 'outlet:id,name,email,role']);

        return response()->json([
            'success' => true,
            'message' => 'Order created',
            'data' => $order,
        ], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $user = $request->user();

        if ($user->role !== 'Head Office') {
            return response()->json([
                'success' => false,
                'message' => 'Only Head Office can update status',
            ], 403);
        }

        $validated = $request->validate([
            'status' => ['required', 'in:pending,completed'],
        ]);

        $order = $this->orderService->updateStatus((int) $id, $validated['status']);

        $order->load(['outlet:id,name,email,role', 'items.product:id,name']);

        return response()->json([
            'success' => true,
            'message' => 'Order status updated',
            'data' => $order,
        ]);
    }
}
