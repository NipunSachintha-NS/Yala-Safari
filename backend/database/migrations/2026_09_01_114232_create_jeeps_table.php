<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('jeeps', function (Blueprint $table) {
            $table->id();
            $table->string('vehicle_number')->unique();
            $table->enum('jeep_type', ['Standard_4x4', 'Luxury_Modified_4x4'])->default('Standard_4x4');
            $table->string('driver_name');
            $table->string('driver_phone');
            $table->enum('status', ['Available', 'On_Tour', 'Maintenance'])->default('Available');
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('jeeps');
    }
};
