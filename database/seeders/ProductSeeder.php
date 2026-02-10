<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Buku Matematika',
                'price' => 90000,
                'stock' => 10,
            ],
            [
                'name' => 'Buku Fisika',
                'price' => 80000,
                'stock' => 20,
            ],
            [
                'name' => 'Buku Kimia',
                'price' => 75000,
                'stock' => 30,
            ],
            [
                'name' => 'Pensil',
                'price' => 2500,
                'stock' => 500,
            ],
            [
                'name' => 'Pulpen',
                'price' => 5000,
                'stock' => 500,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
