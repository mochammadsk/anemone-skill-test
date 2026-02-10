<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'role' => 'Head Office',
            'name' => 'Jhon Doe',
            'email' => 'ho@email.com',
            'email_verified_at' => now(),
            'password' => bcrypt('123123'),
        ]);

        User::create([
            'role' => 'Outlet',
            'name' => 'Jane Roe',
            'email' => 'outlet@email.com',
            'email_verified_at' => now(),
            'password' => bcrypt('123123'),
        ]);
    }
}
