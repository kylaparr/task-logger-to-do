<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create ADMIN user
        User::updateOrCreate(
            ['email' => 'kylaking97@gmail.com'], // admin email
            [
                'name' => 'Admin',
                'password' => Hash::make('12345'), // admin password
                'role' => 'admin',
            ]
        );

        // Create normal USER
        User::updateOrCreate(
            ['email' => 'user@example.com'],
            [
                'name' => 'Regular User',
                'password' => Hash::make('password123'),
                'role' => 'user',
            ]
        );
    }
}
