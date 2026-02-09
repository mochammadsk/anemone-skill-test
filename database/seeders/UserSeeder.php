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
            'name' => 'Head Office',
            'email' => 'ho@email.com',
            'role' => 'ho',
            'password' => bcrypt('123123'),
        ]);

        User::create([
            'name' => 'Outlet',
            'email' => 'outlet@email.com',
            'role' => 'outlet',
            'password' => bcrypt('123123'),
        ]);
    }
}
