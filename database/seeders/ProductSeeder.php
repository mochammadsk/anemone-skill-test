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
            ['name' => 'Buku Matematika', 'price' => 90000, 'stock' => 10],
            ['name' => 'Buku Fisika', 'price' => 80000, 'stock' => 20],
            ['name' => 'Buku Kimia', 'price' => 75000, 'stock' => 30],
            ['name' => 'Buku Biologi', 'price' => 85000, 'stock' => 15],
            ['name' => 'Buku Geografi', 'price' => 70000, 'stock' => 12],
            ['name' => 'Buku Sejarah', 'price' => 65000, 'stock' => 18],
            ['name' => 'Buku Bahasa Indonesia', 'price' => 60000, 'stock' => 25],
            ['name' => 'Buku Bahasa Inggris', 'price' => 65000, 'stock' => 25],
            ['name' => 'Buku Ekonomi', 'price' => 75000, 'stock' => 15],
            ['name' => 'Buku Informatika', 'price' => 95000, 'stock' => 12],
            ['name' => 'Buku Tulis 38 Lembar', 'price' => 4500, 'stock' => 200],
            ['name' => 'Buku Tulis 58 Lembar', 'price' => 6500, 'stock' => 150],
            ['name' => 'Pensil 2B', 'price' => 2500, 'stock' => 500],
            ['name' => 'Pulpen Hitam', 'price' => 5000, 'stock' => 500],
            ['name' => 'Pulpen Biru', 'price' => 5000, 'stock' => 500],
            ['name' => 'Penghapus Putih', 'price' => 2000, 'stock' => 400],
            ['name' => 'Rautan Pensil', 'price' => 2500, 'stock' => 300],
            ['name' => 'Penggaris 30cm', 'price' => 3000, 'stock' => 300],
            ['name' => 'Spidol Whiteboard Hitam', 'price' => 9000, 'stock' => 120],
            ['name' => 'Stapler', 'price' => 25000, 'stock' => 80],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
