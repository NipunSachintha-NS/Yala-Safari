<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('safari_packages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->enum('gate', ['Palatupana', 'Katagamuwa', 'Galge'])->default('Palatupana');
            $table->enum('time_slot', ['Morning', 'Afternoon', 'Full_Day']);
            $table->integer('duration_hours');
            $table->decimal('base_price', 10, 2);
            $table->integer('max_guests')->default(6);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('safari_packages');
    }
};
