<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_ref')->unique();
            $table->foreignId('safari_package_id')->constrained('safari_packages')->cascadeOnDelete();
            $table->foreignId('jeep_id')->nullable()->constrained('jeeps')->nullOnDelete();
            $table->string('customer_name');
            $table->string('customer_phone');
            $table->string('customer_email')->nullable();
            $table->date('safari_date');
            $table->integer('guest_count')->default(2);
            $table->string('pickup_location')->default('Palatupana Gate');
            $table->decimal('total_price', 10, 2)->default(0.00);
            $table->string('status')->default('Pending'); // Pending, Confirmed, Completed, Cancelled
            $table->string('source')->default('Web_Portal');
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('bookings');
    }
};
