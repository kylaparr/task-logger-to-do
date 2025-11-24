<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create or update admin user
        User::updateOrCreate(
            ['email' => 'kylaking97@gmail.com'], // check by email
            [
                'name' => 'Kyla',
                'password' => Hash::make('Harley12345'), // replace with your password
                'role' => 'admin', // admin role
            ]
        );
    }
}
