<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductService
{
    public function paginate(Request $request)
    {
        $perPage = (int) $request->query('per_page', 6);
        $perPage = max(1, min(100, $perPage));

        $query = Product::query()
            ->orderBy('id', 'desc');

        return $query->paginate($perPage);
    }
}
