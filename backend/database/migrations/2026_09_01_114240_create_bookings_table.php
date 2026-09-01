<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_ref')->unique();
            $table->foreignId('safari_package_id')->constrained('safari_packages')->onDelete('cascade');
            $table->foreignId('jeep_id')->nullable()->constrained('jeeps')->nullOnDelete();
            $table->string('customer_name');
            $table->string('customer_phone');
            $table->string('customer_email')->nullable();
            $table->date('safari_date');
            $table->integer('guest_count');
            $table->decimal('total_amount', 10, 2);
            $table->string('pickup_location')->nullable();
            $table->enum('status', ['Pending', 'Confirmed', 'Completed', 'Cancelled'])->default('Pending');
            $table->enum('source', ['AI_Agent', 'Web_Portal', 'Manual_ERP'])->default('Web_Portal');
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('bookings');
    }
};
