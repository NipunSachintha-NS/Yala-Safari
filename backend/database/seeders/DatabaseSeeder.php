<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Admin Operator Account
        User::updateOrCreate(
            ['email' => 'admin@yala.com'],
            [
                'name' => 'Lassa Dispatch Admin',
                'password' => Hash::make('admin123'),
            ]
        );

        $this->call(YalaSafariSeeder::class);
    }
}
