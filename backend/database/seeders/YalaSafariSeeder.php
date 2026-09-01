<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\SafariPackage;
use App\Models\Jeep;

class YalaSafariSeeder extends Seeder {
    public function run(): void {
        SafariPackage::create([
            'name' => 'Yala Morning Leopard Hunt Safari',
            'gate' => 'Palatupana',
            'time_slot' => 'Morning',
            'duration_hours' => 4,
            'base_price' => 25000.00,
            'max_guests' => 6,
        ]);

        SafariPackage::create([
            'name' => 'Yala Afternoon Elephant & Sunset Safari',
            'gate' => 'Palatupana',
            'time_slot' => 'Afternoon',
            'duration_hours' => 4,
            'base_price' => 24000.00,
            'max_guests' => 6,
        ]);

        SafariPackage::create([
            'name' => 'Yala Full-Day Deep Wilderness Safari',
            'gate' => 'Palatupana',
            'time_slot' => 'Full_Day',
            'duration_hours' => 10,
            'base_price' => 45000.00,
            'max_guests' => 6,
        ]);

        Jeep::create([
            'vehicle_number' => 'SP-NC-4021',
            'jeep_type' => 'Luxury_Modified_4x4',
            'driver_name' => 'Kasun Perera',
            'driver_phone' => '+94771234567',
            'status' => 'Available',
        ]);
    }
}
