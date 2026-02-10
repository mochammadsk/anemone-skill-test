<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProductService
{
    public function create(array $payload): Product
    {
        return DB::transaction(function () use ($payload) {
            return Product::create([
                'name' => $payload['name'],
                'price' => $payload['price'],
                'stock' => $payload['stock'],
            ]);
        });
    }

    public function paginate(Request $request)
    {
        $perPage = (int) $request->query('per_page', 6);
        $perPage = max(1, min(100, $perPage));

        $query = Product::query()
            ->orderBy('id', 'desc');

        return $query->paginate($perPage);
    }
}
